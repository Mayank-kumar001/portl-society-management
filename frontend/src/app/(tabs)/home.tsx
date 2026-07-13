import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button } from 'react-native' 
import { useAuthStore } from '@/store/auth-store'

const home = () => {
  const {signOut} = useAuthStore()
  return (
    <View>
      <Text>home</Text>
      <Button title="sign out" onPress={() => {
        signOut()
      }} />
    </View>
  )
}

export default home

const styles = StyleSheet.create({})