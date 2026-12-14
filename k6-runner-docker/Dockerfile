FROM grafana/k6:1.8.0@sha256:b992f241070f3f3a7d78096fa6020db1edcda49297ee8ed9eb0ab847ef3dcb32 AS grafana
FROM python:3.12-slim-bookworm@sha256:44cf1793efa7c7a476bb0f2cff81443f4a072c90c1cb127e2924933daa3e8c64

ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 HOME=/tmp
WORKDIR /opt/k6-runner
COPY --from=grafana /usr/bin/k6 /usr/local/bin/k6
COPY requirements.txt .
RUN python -m pip install --no-cache-dir --disable-pip-version-check -r requirements.txt \
    && groupadd --gid 10001 runner \
    && useradd --uid 10001 --gid 10001 --no-create-home --home-dir /tmp --shell /usr/sbin/nologin runner \
    && install -d -o runner -g runner -m 0700 /var/lib/k6-runner
COPY --chown=10001:10001 runner/ runner/
USER 10001:10001
RUN python -c "from runner.engine import version; assert version('k6') == '1.8.0'"
EXPOSE 8443
STOPSIGNAL SIGTERM
ENTRYPOINT ["python", "-m", "runner.container"]
