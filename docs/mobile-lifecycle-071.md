# Mobile lifecycle hardening (0.7.1)
- Adventure and neighborhood stop RAF requests while hidden and reset their time baseline on return.
- Joystick capture releases on blur and pagehide; tapper tracks the owning pointer or key and cancels interrupted holds without awarding coins.
- Run clears interrupted gestures, ignores unrelated lost capture events, avoids unchanged ARIA writes, and resets its adaptive timing samples when the frame cap changes.
- Safe-area viewport enabled for iOS. The FPS sampler clears stale data when the last meter closes.
- No changes to saved data, economy, physics cadence, online transport, or chosen graphics presets.
- Added deterministic lifecycle tests. Real phone/browser FPS and memory measurements are still required; no performance measurement claimed.
