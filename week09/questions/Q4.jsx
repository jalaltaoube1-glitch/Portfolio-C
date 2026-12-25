
export default function Q4() {
  return (
    <div className="question">
      <h2>Question 4: Converting ReviewList to FlatList</h2>

      <div className="question-text">
        <p>
          In React Native, I would replace the map() method
          with FlatList to display the reviews.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>

        <pre>
          <code>{`import { View, Text, FlatList } from 'react-native'

export default function ReviewList({ reviews }) {
  return (
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={{ padding: 15, margin: 10 }}>
          <Text style={{ fontWeight: 'bold' }}>
            {item.title}
          </Text>

          <Text>{item.body}</Text>

          <Text>Rating: {item.rating}/5</Text>
        </View>
      )}
    />
  )
}`}</code>
        </pre>

        <p>
          FlatList is designed to efficiently display lists
          of data in React Native. The data prop provides the
          reviews, keyExtractor gives each review a unique
          key, and renderItem controls how each review is
          displayed. I replaced div with View and p and
          other text elements with Text.
        </p>
      </div>
    </div>
  )
}
