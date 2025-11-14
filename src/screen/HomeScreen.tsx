import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { MenuItemList } from '../components/home'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
 return (
    <SafeAreaView style={{flex:1}}>
      <MenuItemList />
   </SafeAreaView>
  )
}

const styles = StyleSheet.create({})