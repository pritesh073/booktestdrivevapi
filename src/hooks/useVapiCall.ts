import { useCallback, useEffect, useRef, useState } from 'react';
import Vapi from '@vapi-ai/web';
import { VAPI_CONFIG } from '../config/vapi';
import type { CallState, CallSummary } from '../types/call';
import { formatDuration, isMicrophonePermissionError } from '../utils/callUtils';

const MIC_PERMISSION_ERROR_MESSAGE =
  'Microphone access was denied. Please allow microphone permissions in your browser settings and try again.';

export function useVapiCall() {
  const [callState, setCallState] = useState<CallState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [callSummary, setCallSummary] = useState<CallSummary | null>(null);

  const clientRef = useRef<Vapi | null>(null);
  const callStartTimeRef = useRef<number | null>(null);
  const callStateRef = useRef<CallState>('idle');
  const mountedRef = useRef(true);

  const updateCallState = useCallback((next: CallState) => {
    callStateRef.current = next;
    if (mountedRef.current) {
      setCallState(next);
    }
  }, []);

  const finalizeCallSummary = useCallback(() => {
    if (callStartTimeRef.current === null) {
      return;
    }
    const elapsed = Date.now() - callStartTimeRef.current;
    callStartTimeRef.current = null;
    if (mountedRef.current) {
      setCallSummary({
        durationMs: elapsed,
        durationLabel: formatDuration(elapsed),
        endedAt: Date.now(),
      });
    }
  }, []);

  const getClient = useCallback((): Vapi => {
    if (clientRef.current) {
      return clientRef.current;
    }

    const client = new Vapi(VAPI_CONFIG.publicKey);

    client.on('call-start', () => {
      if (!mountedRef.current) return;
      setErrorMessage(null);
      setCallSummary(null);
      callStartTimeRef.current = Date.now();
      updateCallState('in-call');
    });

    client.on('call-end', () => {
      if (callStateRef.current === 'in-call' || callStartTimeRef.current !== null) {
        finalizeCallSummary();
      }
      updateCallState('ended');
    });

    client.on('call-start-failed', (event) => {
      callStartTimeRef.current = null;
      if (!mountedRef.current) return;
      if (isMicrophonePermissionError(event)) {
        setErrorMessage(MIC_PERMISSION_ERROR_MESSAGE);
        updateCallState('permission-needed');
      } else {
        setErrorMessage('We could not connect the call right now. Please try again.');
        updateCallState('idle');
      }
    });

    client.on('error', (err) => {
      callStartTimeRef.current = null;
      if (!mountedRef.current) return;
      if (isMicrophonePermissionError(err)) {
        setErrorMessage(MIC_PERMISSION_ERROR_MESSAGE);
        updateCallState('permission-needed');
        return;
      }
      if (callStateRef.current === 'connecting' || callStateRef.current === 'in-call') {
        setErrorMessage('Something interrupted the call. Please try again.');
      }
      updateCallState('idle');
    });

    clientRef.current = client;
    return client;
  }, [finalizeCallSummary, updateCallState]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const client = clientRef.current;
      if (client) {
        client.removeAllListeners();
        void client.stop().catch(() => {
          // Ignore cleanup errors on unmount
        });
        clientRef.current = null;
      }
    };
  }, []);

  const toggleCall = useCallback(async () => {
    const current = callStateRef.current;

    if (current === 'in-call') {
      try {
        if (clientRef.current) {
          await clientRef.current.stop();
        }
      } catch {
        // Ignore stop errors so the summary still displays cleanly
      } finally {
        if (callStartTimeRef.current === null) {
          callStartTimeRef.current = Date.now();
        }
        finalizeCallSummary();
        updateCallState('ended');
      }
      return;
    }

    if (current === 'connecting') {
      return;
    }

    setErrorMessage(null);
    setCallSummary(null);
    updateCallState('connecting');

    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.mediaDevices &&
        navigator.mediaDevices.getUserMedia
      ) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      }

      const client = getClient();
      await client.start(VAPI_CONFIG.assistantId);
    } catch (err) {
      callStartTimeRef.current = null;
      if (!mountedRef.current) return;
      if (isMicrophonePermissionError(err)) {
        setErrorMessage(MIC_PERMISSION_ERROR_MESSAGE);
        updateCallState('permission-needed');
      } else {
        setErrorMessage('Unable to start the call. Please check your connection and try again.');
        updateCallState('idle');
      }
    }
  }, [finalizeCallSummary, getClient, updateCallState]);

  const dismissError = useCallback(() => {
    setErrorMessage(null);
    if (callStateRef.current === 'permission-needed') {
      updateCallState('idle');
    }
  }, [updateCallState]);

  const dismissSummary = useCallback(() => {
    setCallSummary(null);
  }, []);

  return {
    callState,
    errorMessage,
    callSummary,
    toggleCall,
    dismissError,
    dismissSummary,
  };
}
