import { Link } from 'expo-router'
import React from 'react'
import { View, Text } from 'react-native'

export default function NotFound() {
    return (
        <View>
            <Text>Page Not Found!!!</Text>

            <Link href="/">
                <Text>Go Home</Text>
            </Link>
        </View>
    )
}
