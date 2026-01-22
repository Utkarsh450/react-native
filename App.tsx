import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      
      <Text style={{styles.container}}>At last it worked</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {

    fontSize: 10
  }
})