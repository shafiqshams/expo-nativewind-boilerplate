import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-slate-900">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-8">
        {/* Header */}
        <View className="items-center mt-4 mb-8">
          <View className="bg-indigo-600/10 dark:bg-indigo-400/10 p-4 rounded-3xl mb-4">
            <Ionicons name="flash" size={44} className="text-indigo-600 dark:text-indigo-400" />
          </View>
          <Text className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 text-center tracking-tight">
            Expo Router Boilerplate
          </Text>
          <Text className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-2 text-center max-w-[280px]">
            Ready-to-go boilerplate with NativeWind, Expo Router, and TypeScript.
          </Text>
        </View>

        {/* Tech Stack Badges */}
        <View className="flex-row flex-wrap justify-center gap-2 mb-8">
          <View className="flex-row items-center bg-indigo-50 dark:bg-slate-800 border border-indigo-100/50 dark:border-slate-700/50 px-3 py-1.5 rounded-full">
            <Text className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">Expo SDK 54</Text>
          </View>
          <View className="flex-row items-center bg-sky-50 dark:bg-slate-800 border border-sky-100/50 dark:border-slate-700/50 px-3 py-1.5 rounded-full">
            <Text className="text-xs font-semibold text-sky-700 dark:text-sky-300">Expo Router v6</Text>
          </View>
          <View className="flex-row items-center bg-emerald-50 dark:bg-slate-800 border border-emerald-100/50 dark:border-slate-700/50 px-3 py-1.5 rounded-full">
            <Text className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">NativeWind v4</Text>
          </View>
          <View className="flex-row items-center bg-purple-50 dark:bg-slate-800 border border-purple-100/50 dark:border-slate-700/50 px-3 py-1.5 rounded-full">
            <Text className="text-xs font-semibold text-purple-700 dark:text-purple-300">TypeScript</Text>
          </View>
        </View>

        {/* Features list */}
        <View className="space-y-4 mb-10">
          <Text className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">
            Features Included
          </Text>

          {/* Feature 1 */}
          <View className="flex-row items-start bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-4 rounded-2xl mb-3 shadow-sm shadow-slate-100 dark:shadow-none">
            <View className="bg-indigo-50 dark:bg-indigo-900/30 p-2.5 rounded-xl mr-4">
              <Ionicons name="folder-open" size={20} className="text-indigo-600 dark:text-indigo-400" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-bold text-slate-800 dark:text-slate-100">
                File-based Routing
              </Text>
              <Text className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                App structures automatically map to routes, using Expo Router.
              </Text>
            </View>
          </View>

          {/* Feature 2 */}
          <View className="flex-row items-start bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-4 rounded-2xl mb-3 shadow-sm shadow-slate-100 dark:shadow-none">
            <View className="bg-sky-50 dark:bg-sky-900/30 p-2.5 rounded-xl mr-4">
              <Ionicons name="color-palette" size={20} className="text-sky-600 dark:text-sky-400" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-bold text-slate-800 dark:text-slate-100">
                NativeWind Tailwind Styling
              </Text>
              <Text className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                Write responsive and elegant Tailwind CSS classes that compile to fast native styles.
              </Text>
            </View>
          </View>

          {/* Feature 3 */}
          <View className="flex-row items-start bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-4 rounded-2xl mb-3 shadow-sm shadow-slate-100 dark:shadow-none">
            <View className="bg-emerald-50 dark:bg-emerald-900/30 p-2.5 rounded-xl mr-4">
              <Ionicons name="code-slash" size={20} className="text-emerald-600 dark:text-emerald-400" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-bold text-slate-800 dark:text-slate-100">
                TypeScript Configured
              </Text>
              <Text className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                Full type safety out of the box for layouts, routes, and custom components.
              </Text>
            </View>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity 
          activeOpacity={0.8}
          className="bg-indigo-600 dark:bg-indigo-500 p-4 rounded-2xl flex-row justify-center items-center space-x-2 mt-auto shadow-lg shadow-indigo-600/20"
        >
          <Text className="text-white text-base font-bold text-center">
            Get Started
          </Text>
          <Ionicons name="arrow-forward" size={18} className="text-white ml-2" />
        </TouchableOpacity>

        {/* Footer */}
        <Text className="text-center text-xs text-slate-400 mt-6 dark:text-slate-500">
          Edit app/index.tsx to customize this screen.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
