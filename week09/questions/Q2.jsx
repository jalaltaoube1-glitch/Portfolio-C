
export default function Q2() {
  return (
    <div className="question">
      <h2>Question 2: Storage on Mobile</h2>

      <div className="question-text">
        <p>
          sessionStorage and localStorage do not exist in React
          Native. Explain the alternatives for storing a JWT.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>

        <p>
          Browser storage APIs such as sessionStorage and
          localStorage are unavailable in React Native because
          mobile apps do not run inside a normal web browser.
          They use native mobile environments instead.
        </p>

        <p>
          AsyncStorage is a React Native library that provides
          persistent storage for general application data.
          However, its data is not encrypted by default.
          SecureStore provides encrypted storage for sensitive
          information using the device's secure storage
          facilities.
        </p>

        <p>
          I would use SecureStore to store a JWT token because
          the token is sensitive authentication information.
          SecureStore offers better protection against
          unauthorised access on both iOS and Android.
        </p>
      </div>
    </div>
  )
}

