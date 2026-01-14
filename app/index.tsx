import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.wth}>POM LUK MUENG THAI</Text>
      <Text style={[styles.wsoptxt, { fontSize: 20 }, styles.txtbold]}>welcome to SAU</Text>
      <Text style={[styles.wsoptxt, { fontSize: 10 }]}>welcome to DTi</Text>
      <Link href={"/singin"} style={{
        backgroundColor: '#ffcc00',
        paddingHorizontal: 40,
        paddingVertical: 20,
        borderRadius: 10,
        color: '#0000ff',
        fontWeight: 'bold',
      }}>
        Open Singin
      </Link>
      <Link href={"/singup"} style={{
        backgroundColor: '#ffcc00',
        paddingHorizontal: 40,
        paddingVertical: 20,
        borderRadius: 10,
        color: '#0000ff',
        fontWeight: 'bold',
      }}>
        Open Singup
      </Link>
    </View>
  );
}
//-------
const styles = StyleSheet.create({
  txtbold: {
    fontWeight: 'bold',
  },

  wsoptxt: {
    color: '#0000ff', textDecorationLine: 'underline'
  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  wth: { fontSize: 30, fontWeight: 'bold', color: '#00ff00 ' },
});
