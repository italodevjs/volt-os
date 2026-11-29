# VOLT OS

Electric vehicle systems laboratory: a browser-local numerical simulation of a 96s4p battery, longitudinal dynamics and supervisory control.

## Run

Serve with `python -m http.server 8000` and open localhost:8000. Run `node --test` with Node 22.

384 cell states, parallel current distribution, thermal dynamics, regenerative braking, fault injection and logical bus telemetry.

[Model and limitations](docs/model.md) · [Source](src/model.mjs) · [Tests](tests/model.test.mjs)

Educational prototype, not validated vehicle firmware. No physical CAN interface or 3D model.
