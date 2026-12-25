
export default function Q1() {
  return (
    <div className="question">
      <h2>Question 1: Forms in React Native</h2>

      <div className="question-text">
        <p>
          React Native does not have a &lt;form&gt; element.
          Looking at the login form built in Practical 6,
          explain how you would rebuild it for a mobile app.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>

        <p>
          In React Native, I would replace the HTML form with
          a View component to contain the login form. I would
          use TextInput components instead of input elements
          for the email and password fields. I would use a
          Pressable or Button component instead of a button.
        </p>

        <p>
          To handle form submission, I would create a
          handleLogin function and connect it to the
          onPress event of the button. I would use useState
          to store the email and password values and then
          send them to the login API when the user presses
          the button.
        </p>
      </div>
    </div>
  )
}

