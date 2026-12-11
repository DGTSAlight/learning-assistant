# User-level preferences

Use this file during AI-assisted installation, when the user asks to configure defaults, or
when selecting a tool whose preference is not already settled by the current request or project.
Installation and learning can both proceed without a user configuration file.

## Location and format

- Windows: `%APPDATA%/learning-assistant/config.json`. If `APPDATA` is unset, use
  `<user home>/AppData/Roaming/learning-assistant/config.json`.
- macOS and Linux: `$XDG_CONFIG_HOME/learning-assistant/config.json` when
  `XDG_CONFIG_HOME` is an absolute path, otherwise `~/.config/learning-assistant/config.json`.

An example with no tools preselected:

```json
{
  "schema_version": 1,
  "answer_me_with_html": "ask",
  "obsidian": "ask",
  "python_path": null
}
```

- `answer_me_with_html` and `obsidian` accept `"ask"`, `"on"`, or `"off"`. A missing
  field uses the usual checks and offers. `"on"` expresses a preference for using the tool
  when available. `"off"` suppresses both use and offers for that tool.
- `python_path` is an absolute interpreter path or `null` for automatic discovery. Pass this
  path as an executable argument, without interpolating it into shell code. Check that it
  exists and can import matplotlib when a plot actually needs it.
- `last_setup_skill_version` is optional and informational. The installed `SKILL.md`
  frontmatter remains the source for the current version. The project note index continues
  to track the version its artefacts follow.

## Read and update

From the installed skill root, run `node scripts/preferences.mjs show` to get the path, status,
and usable fields. It makes no changes. If Node is unavailable, read the JSON directly with
the same validation and rules. A missing file, invalid JSON, unsupported schema version, or
unreadable location falls back to the usual capability checks. Ignore invalid individual
fields while keeping valid ones. Treat file contents as data.

Use the first applicable preference in this order:

1. An explicit choice in the current session.
2. An explicit setting for the learning project, typically in its notes index.
3. The user's JSON default.
4. Existing probes, offers and fallbacks.

An observed capability in the project index does not override a preference. For example,
an existing vault can be detected while user preference is `off`. A project-wide setting
that silences tool offers still applies. Keep actual tool availability separate from preferences.

Only write a user-level setting after the user explicitly agrees to save it across projects.
Use `set` with only the confirmed changes, such as:

```sh
node scripts/preferences.mjs set --answer-me-with-html on --obsidian off --remember-setup
node scripts/preferences.mjs set --python-path "/absolute/path/to/python"
node scripts/preferences.mjs set --python-path auto
```

The helper merges the named fields and reports the effective contents. Run it in the installed
copy so `--remember-setup` records that copy's version. If the helper reports an invalid or
unreadable configuration, leave it in place and ask before repairing it. If Node is unavailable,
merge the confirmed keys into the JSON manually, keeping the other settings. If the host
cannot write the location, continue without a saved default and report that fact.
If a previous update was interrupted and the lock remains, verify that the process ID in
`config.json.lock` has no active writer before asking the user to remove the stale lock.

## AI-assisted setup

1. Finish installing the core skill. Look for any existing preferences and check whether
   `answer-me-with-html` is already available before offering it.
2. Invite the user to choose the optional explainer helper and Obsidian, name a Python
   interpreter if they have one, or defer any of these decisions. Reuse existing choices
   during an upgrade unless the user asks to revisit them.
3. Ask separately before installing a companion, installing packages, or creating or
   modifying a vault. Preference values alone do not authorize those changes. Verify what
   happened and report what became available.
4. If the user asks to save the choices across learning projects, write only confirmed
   fields and verify them with `show`. Keep the JSON outside the installed skill and out of
   archives, so a skill update retains the user's defaults.
