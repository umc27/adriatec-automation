# Local background job helper

## Purpose

`tools/ubuntu-job` is a small local CLI for starting a long-running shell command without keeping the calling terminal open. Each job receives a random 32-character ID and stores its metadata, runner and output in a protected local directory.

## Commands

```bash
# Start a job; wrap the full shell command in quotes after --.
./tools/ubuntu-job start --label "report build" -- 'bash -lc "sleep 5; echo DONE"'

# Show recent jobs.
./tools/ubuntu-job list

# Check one job.
./tools/ubuntu-job status JOB_ID

# Read the most recent output lines.
./tools/ubuntu-job output JOB_ID --lines 100

# Request termination of that job's process group.
./tools/ubuntu-job stop JOB_ID
```

## Local paths

Default:
- Job storage: `~/.local/state/adriatec-automation/background-jobs`
- Working directory: the current user's home directory.

Optional environment variables:
- `ADRIATEC_JOB_ROOT`: custom job storage path.
- `ADRIATEC_JOB_CWD`: working directory for launched commands.

The storage directory and job files are created with user-only permissions.

## State and exit codes

- `running`: the recorded process appears to exist.
- `completed`: an exit code was recorded.
- `stopped`: the stop operation sent SIGTERM; a 143 exit code indicates termination by SIGTERM.
- `unknown_or_interrupted`: no completion code exists and the process is no longer present.

Exit code 0 indicates success. Other non-zero codes indicate an error or an application-specific result.

## Limitations

This is not a durable job scheduler. A running job may be interrupted by shutdown, reboot, process termination or machine failure. Jobs are not automatically deleted; define a retention policy before using it for high-volume tasks.

The CLI intentionally executes local shell commands. Use it only with trusted, operator-reviewed commands. Never pass untrusted remote input and never embed secrets in command strings. The command is stored in a protected local runner file even when the metadata preview is shorter.