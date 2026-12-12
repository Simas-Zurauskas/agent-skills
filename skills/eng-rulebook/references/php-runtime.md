# PHP deployment and process behavior

## Applicability

Web-server and SAPI configuration, OPcache, FPM, uploads and persistent PHP workers.

## Checks

### PHPRUN1 — Inspect effective configuration

CLI settings may differ from the serving SAPI/pool. Validate effective configuration for public
error disclosure, protected logging, session/cookie security and resource limits.  Committed config
alone does not prove deployment applied it.

### PHPRUN2 — Deployments activate the intended code

Confirm that OPcache resets and worker restarts activate the release, on rollback and in warm
workers; a green build does not prove old bytecode is gone. From PHP 8.5 OPcache is always loaded:
remove `zend_extension=opcache` from php.ini and Dockerfiles. It runs only where `opcache.enable` is
on for the serving SAPI, so read `opcache_get_status()` over HTTP, not from the CLI.

### PHPRUN3 — Process lifetime preserves isolation and completion

FrankenPHP worker mode resets only superglobals, the request body, response headers and session.
`$_ENV` writes, statics, globals, `ini_set`, timezone, locale, `umask`, the default stream context,
error handlers and shutdown functions persist; `setlocale` and `umask` also hit concurrent requests.
Reset request, tenant and identity state in your services and keep durable counters and jobs out of
memory. Set outbound deadlines (execution limits are not I/O limits); never rely on exit finalizers.

### PHPRUN4 — Routing and body handling cannot bypass safeguards

Keep secrets, source/vendor internals and uploads from becoming unintended executable endpoints.
Inspect actual document-root/routing/PATH_INFO/FPM behavior rather than assuming every file is
public or private. Handle PHP's oversized/truncated inputs, empty oversize POST, max input limits
and upload error codes explicitly. Client-side file limits do not protect server parsing.
