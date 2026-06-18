import { Component } from "react";
import {
    Image,
    ImageBackground,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default class HomeScreen extends Component {
  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.droidSafeArea} />

        <ImageBackground
          source={require("../assets/bg.png")}
          style={styles.backgroundImage}
        >
          <View style={styles.titleBar}>
            <Text style={styles.titleText}>
              ISS Tracker App
            </Text>
          </View>

          <TouchableOpacity
            style={styles.routeCard}
            onPress={() =>
              this.props.navigation.navigate("IssLocation")
            }
          >
            <Text style={styles.routeText}>
              ISS Location
            </Text>

            <Text style={styles.knowMore}>
              Know More ---&gt;
            </Text>

            <Text style={styles.bgDigit}>
              1
            </Text>

            <Image
              source={require("../assets/iss_icon.png")}
              style={styles.iconImage}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.routeCard}
            onPress={() =>
              this.props.navigation.navigate("Meteors")
            }
          >
            <Text style={styles.routeText}>
              Meteors
            </Text>

            <Text style={styles.knowMore}>
              Know More ---&gt;
            </Text>

            <Text style={styles.bgDigit}>
              2
            </Text>

            <Image
              source={require("../assets/meteor_icon.png")}
              style={styles.iconImage}
            />
          </TouchableOpacity>
        </ImageBackground>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  droidSafeArea: {
    marginTop:
      Platform.OS === "android"
        ? StatusBar.currentHeight
        : 0
  },

  backgroundImage: {
    flex: 1,
    resizeMode: "cover"
  },

  titleBar: {
    flex: 0.15,
    justifyContent: "center",
    alignItems: "center"
  },

  titleText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "white"
  },

  routeCard: {
    flex: 0.25,
    marginLeft: 50,
    marginRight: 50,
    marginTop: 50,
    borderRadius: 30,
    backgroundColor: "white"
  },

  routeText: {
    fontSize: 35,
    fontWeight: "bold",
    paddingLeft: 30,
    marginTop: 75
  },

  knowMore: {
    paddingLeft: 30,
    color: "red"
  },

  bgDigit: {
    position: "absolute",
    color: "rgba(183,183,183,0.5)",
    fontSize: 150,
    right: 20,
    bottom: -35,
    fontWeight: "bold"
  },

  iconImage: {
    position: "absolute",
    height: 200,
    width: 200,
    resizeMode: "contain",
    right: -50,
    top: -30
  }
});