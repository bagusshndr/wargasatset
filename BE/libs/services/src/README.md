# Services Layer

Business/domain services live here.

Current shape:

```text
libs/services/src/<domain>/
  providers/
  models/
  params/
  mappers/
```

Example:

```text
libs/services/src/announcements/
  providers/
  models/
  params/
  mappers/
```

Files under `src/modules/*/application` are compatibility re-exports so old imports keep building while app-layer controllers and provider modules use `libs/services` directly.
