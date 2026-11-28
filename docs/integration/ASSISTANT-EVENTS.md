# Assistant events

## IMPLEMENTED — local callbacks

```ts
onStatus(listener: (value: ConnectionState) => void): void
onTranscript(listener: (value: TranscriptMessage[]) => void): void
onGeneration(listener: (value: GenerationState) => void): void
sendText(text: string, transact: (transaction: SceneTransaction) => ToolResult): Promise<void>
connect(): Promise<void>
startListening(): Promise<void>
stopListening(): void
```

`RealtimeAIClient` in `src/ai/realtimeClient.ts` supports one listener of each kind. Scene updates are observed through the scene session subscription. Text input uses the local parser and a generation keyword heuristic. Acknowledgments consume actual synchronous command results.

- `ConnectionState` exposes `OFFLINE | CONNECTING | CONNECTED | LISTENING | THINKING | EXECUTING | SPEAKING | DISCONNECTED | ERROR`. `CONNECTED` includes local fallback. `THINKING` and `EXECUTING` reflect local processing or generation, so they are not transport signals. The type includes `SPEAKING` and `DISCONNECTED` without a live producer.
- `TranscriptMessage` contains `id`, `role: 'user' | 'assistant'`, `text`, and optional `status: 'partial' | 'final'`. Current messages are final.
- `GenerationState` contains `status: 'IDLE' | 'GENERATING' | 'READY' | 'ERROR' | 'CANCELED'`, `progress: number`, and optional `taskId`, `prompt`, and `error`. The client emits progress while polling. `READY` indicates a task returned a model URL. Scene insertion and asset decode are separate operations.
- Unsupported commands and handled generation failures surface assistant messages. Some status transitions are brief and React can batch them. Transport or malformed-response failures can throw from `generate3DModel` before a terminal generation callback. Treat errors as outcomes, not stable connection modes.

## PARTIAL — realtime and voice activity

`connect` POSTs to `/api/realtime/session` and falls back locally on failures or missing session data. The browser does not negotiate a peer connection. `startListening` requests a microphone stream and `stopListening` releases tracks. `LISTENING` means stream acquisition, with no voice-activity detector, amplitude signal, transcription or assistant audio playback.

## PROPOSED — versioned events for E2, E3 and E15

```ts
type AssistantEventV1 = { version: 1; sessionId: string; seq: number; at: string } & (
  | { type: 'transport'; state: 'offline' | 'connecting' | 'connected' | 'error'; mode: 'local' | 'realtime' }
  | { type: 'voice.activity'; direction: 'input' | 'output'; active: boolean; amplitude: number }
  | { type: 'tool.execution'; requestId: string; tool: string; phase: 'proposed' | 'awaiting-confirmation' | 'running' }
  | { type: 'tool.outcome'; outcome: SceneToolOutcomeV1 }
  | { type: 'transcript'; message: TranscriptMessage }
  | { type: 'generation'; state: GenerationState }
  | { type: 'error'; code: string; message: string; requestId?: string }
)
```

Use monotonic sequence numbers within a session, explicit reconnect semantics, and correlated tool outcomes after actual commit. Amplitude is a normalized, rate-limited input/output signal in [0, 1]. It must not control engine work or expose raw samples. Keep media permission and playback state separate from transport and scene state. v1 can adapt the existing callbacks without changing their consumers during migration. No event stream or live tool execution is implemented by this document.
