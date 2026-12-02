# Linux Server Setup and Support Toolkit

Roadmap references: Linux Server Setup and Configuration Management, both Intermediate: https://roadmap.sh/projects/linux-server-setup and https://roadmap.sh/projects/configuration-management

## What it does

The Bash utility collects basic read-only host diagnostics. The Ansible playbook separates base packages, Nginx, a static sample page, and optional SSH key setup into roles with tags.

## Understand the pieces

The script reads system state and prints a report; it does not repair the machine. Ansible is the change mechanism. Its inventory names the managed host, the playbook selects roles, and each role describes a desired state. Re-running a well-written configuration playbook should converge on that state.

## Practice safely

Run the diagnostic script on a Linux machine. For Ansible, review inventory.example.ini and variables first. Start with a disposable Linux VM that you control, run Ansible in check mode, inspect the diff, then apply only if the plan is understood. Do not point the example at an employer or shared server.

The example assumes a Debian-family target with sudo access. The SSH role is skipped unless a public key is supplied. Never put a private key in this repository.

## Interview topics

Explain the difference between a process and a systemd service, how DNS and ports affect Nginx reachability, why SSH keys need safe permissions, what Ansible idempotence means, and how you would separate an application fault from disk exhaustion.

## Extend it

Add a service health check, a non-root application user, firewall rules, backup/restore instructions, and a post-change verification role. Write a rollback plan before adding destructive steps.
