
export default function Q5() {
  return (
    <div className="question">
      <h2>Question 5: Web to Native Syntax</h2>

      <div className="question-text">
        <p>
          A ReviewCard component can be converted from React
          web syntax to React Native using View, Text and
          StyleSheet.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>

        <pre>
          <code>{`import { View, Text, StyleSheet } from 'react-native'

export default function ReviewCard({ title, body, rating }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      <Text style={styles.rating}>Rating: {rating}/5</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    margin: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8
  },
  body: {
    fontSize: 14,
    marginBottom: 8
  },
  rating: {
    fontSize: 12,
    color: '#555'
  }
})`}</code>
        </pre>

        <p>
          In React Native, View replaces div and Text
          replaces p. StyleSheet.create is used to define
          reusable styles instead of CSS className
          attributes. These styles are applied using the
          style prop.
        </p>
      </div>
    </div>
  )
}
