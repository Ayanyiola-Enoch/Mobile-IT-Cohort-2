import { ScrollView, StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.page}>
      <View style={styles.redBox1}></View>
      <View style={styles.redBox}></View>
      {/* <View style={styles.redBox}></View>
      <View style={styles.redBox}></View>
      <View style={styles.redBox}></View>
      <View style={styles.redBox}></View>
      <View style={styles.redBox}></View>
      <View style={styles.redBox}></View>
      <View style={styles.redBox}></View>
      <View style={styles.redBox}></View> */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 30,
  },
  redBox1: {
    width: 100,
    height: 100,
    backgroundColor: "red",
    paddingBottom: 10,
    borderWidth: 5,
    borderColor: "blue",
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 30,
    borderStyle: "dashed",
    marginBottom: 10,
  },
  redBox: {
    width: 100,
    height: 100,
    backgroundColor: "orange",
    marginTop: 10,
  },
});
