import CodeBlock from '../../components/CodeBlock'
import Callout from '../../components/Callout'
import { REMOTE_REPO } from '../../links'

export default function BuildRemote() {
  return (
    <>
      <h1>Build and sign the remote</h1>
      <p className="lead">
        A fresh clone builds with no setup. Release signing is optional and reads its settings from a properties file or
        from environment variables.
      </p>

      <h2>Debug build</h2>
      <CodeBlock lang="bash">{`git clone ${REMOTE_REPO}.git
cd viotv-remote
./gradlew test
./gradlew assembleDebug`}</CodeBlock>
      <p>Debug builds use the default Android debug key, so they work right after cloning.</p>

      <h2>Release build</h2>
      <p>To sign with your own key, first create a keystore if you don't have one yet:</p>
      <CodeBlock lang="bash">{`mkdir -p keystore
keytool -genkeypair -v -keystore keystore/release.jks \\
  -alias viotv -keyalg RSA -keysize 2048 -validity 10000`}</CodeBlock>
      <p>Then copy the example file and fill it in:</p>
      <CodeBlock lang="bash">{`cp keystore.properties.example keystore.properties`}</CodeBlock>
      <CodeBlock lang="properties" title="keystore.properties">{`storeFile=keystore/release.jks
storePassword=YOUR_STORE_PASSWORD
keyAlias=YOUR_KEY_ALIAS
keyPassword=YOUR_KEY_PASSWORD`}</CodeBlock>
      <p>Or set the matching environment variables. This is handy in CI:</p>
      <table className="table">
        <thead>
          <tr><th>Property</th><th>Environment variable</th></tr>
        </thead>
        <tbody>
          <tr><td><code>storeFile</code></td><td><code>VIOTV_KEYSTORE_PATH</code></td></tr>
          <tr><td><code>storePassword</code></td><td><code>VIOTV_KEYSTORE_PASSWORD</code></td></tr>
          <tr><td><code>keyAlias</code></td><td><code>VIOTV_KEY_ALIAS</code></td></tr>
          <tr><td><code>keyPassword</code></td><td><code>VIOTV_KEY_PASSWORD</code></td></tr>
        </tbody>
      </table>
      <CodeBlock lang="bash">{`./gradlew assembleRelease`}</CodeBlock>
      <Callout kind="warn" title="Silent fallback">
        If any of the four values is missing, or <code>storeFile</code> doesn't exist, <code>assembleRelease</code>{' '}
        signs with the <strong>debug key</strong> and doesn't warn you. Check the signature before you distribute:
        <code style={{ display: 'block', marginTop: 8 }}>apksigner verify --print-certs app/build/outputs/apk/release/app-release.apk</code>
      </Callout>
      <Callout kind="note" title="Bumping the version">
        <code>versionName</code> in <code>app/build.gradle.kts</code> and the <code>appVersion</code> string in{' '}
        <code>VioTvApplication.kt</code> (sent to the TV during pairing) are separate. Update both.
      </Callout>
    </>
  )
}
