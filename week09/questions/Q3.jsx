
export default function Q3() {
  return (
    <div className="question">
      <h2>Question 3: Security Audit</h2>

      <div className="question-text">
        <p>
          A teammate has used AsyncStorage to save a JWT
          after login. Identify the security concern.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>

        <p>
          The security concern with using AsyncStorage is
          that the JWT is stored as unencrypted data. If
          someone gains access to the application's stored
          data, they may be able to obtain the token and
          use it to access the user's account.
        </p>

        <p>
          Instead, I would use Expo SecureStore. It provides
          encrypted storage by using the iOS Keychain on
          Apple devices and Android Keystore on Android
          devices.
        </p>

        <p>
          This is more secure because sensitive authentication
          information is protected by the operating system's
          security features rather than being stored as
          ordinary unencrypted application data.
        </p>
      </div>
    </div>
  )
}
