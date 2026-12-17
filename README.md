<img src="images/loadmill-macOS-app-icon.png" width="64">

# Loadmill Desktop App
Run and manage your [Loadmill](https://www.loadmill.com) tests locally.

## Releases
Download the latest release [here](https://github.com/loadmill/desktop-app/releases/latest).

## Docs
See the [Loadmill docs](https://docs.loadmill.com/introduction/deviceless-mobile-testing) for more information.

## Scheduled CUA monitors
The private agent can run scheduled web monitors in Cloud Chrome and mobile monitors on Android and iOS in Loadmill Cloud alongside API, load and UI tests. Check **Settings → Private Agents → CUA tests** in Loadmill to see whether the connected agent supports monitors.

The app bundles Droid CLI during standalone preparation. No global Node or Droid CLI installation is needed on the user's machine. The default is the latest published CLI. Set `DROID_CUA_PACKAGE` to an npm version or the absolute path to a CLI tarball to override it.

The agent must support `DROID_CUA_CLI_PATH` and the CLI must support monitor results. Agent 0.1.209 and Droid CLI 2.56.0 predate those features. Mobile checks also require an agent that probes `--monitor-capabilities` and a CLI that reports `web mobile`. After both packages are published, update the agent dependency and rebuild the standalone app with the matching CLI. The agent receives a scoped credential and the cloud service supplies the pinned app.

### Testing local changes
Build the agent and Droid CLI in their respective checkouts. For sibling repositories, add these lines to the desktop app's ignored `.env` file.

```dotenv
LOADMILL_AGENT_DIR=../loadmill/packages/agent
DROID_CUA_DIR=../droid-cua
```

Restart `yarn start` after changing these paths. The private agent log should show `CUA monitoring enabled: true, mobile: true`. Packaged builds ignore both local paths.

## Troubleshooting
If you encounter any issues with the Loadmill Desktop App, please check the following:
- Ensure you have the latest version of the app installed.
- Review the [logs](#logs) for any error messages. You can find the logs in the following 

### Logs

#### MacOS
All logs are stored in:

```
$HOME/Library/Logs/Loadmill/
```

#### Windows
For Windows users, logs can be found in:

```
C:\Users\<username>\AppData\Roaming\Loadmill\logs
```
- If you need further assistance, please contact our support team at support@loadmill.com
