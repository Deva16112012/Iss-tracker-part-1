import { Component } from "react";
import {
    Alert,
    Image,
    ImageBackground,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View
} from "react-native";

import axios from "axios";
import MapView, { Marker } from "react-native-maps";

export default class IssLocationScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      location: {}
    };
  }

  componentDidMount() {
    this.getIssLocation();

    this.interval = setInterval(() => {
      this.getIssLocation();
    }, 5000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  getIssLocation = () => {
    axios
      .get("https://api.wheretheiss.at/v1/satellites/25544")
      .then((response) => {
        this.setState({
          location: response.data
        });
      })
      .catch((error) => {
        Alert.alert(error.message);
      });
  };

  render() {
    if (Object.keys(this.state.location).length === 0) {
      return (
        <View style={styles.loadingContainer}>
          <Text>Loading...</Text>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.droidSafeArea} />

        <ImageBackground
          source={require("../assets/bg.png")}
          style={styles.backgroundImage}
        >
          <View style={styles.titleContainer}>
            <Text style={styles.titleText}>
              ISS Location
            </Text>
          </View>

          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              region={{
                latitude: this.state.location.latitude,
                longitude: this.state.location.longitude,
                latitudeDelta: 100,
                longitudeDelta: 100
              }}
            >
              <Marker
                coordinate={{
                  latitude: this.state.location.latitude,
                  longitude: this.state.location.longitude
                }}
              >
                <Image
                  source={require("../assets/iss_icon.png")}
                  style={{
                    width: 50,
                    height: 50
                  }}
                />
              </Marker>
            </MapView>
          </View>

          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              Latitude: {this.state.location.latitude}
            </Text>

            <Text style={styles.infoText}>
              Longitude: {this.state.location.longitude}
            </Text>

            <Text style={styles.infoText}>
              Altitude: {this.state.location.altitude}
            </Text>

            <Text style={styles.infoText}>
              Velocity: {this.state.location.velocity}
            </Text>
          </View>
        </ImageBackground>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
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

  titleContainer: {
    flex: 0.1,
    justifyContent: "center",
    alignItems: "center"
  },

  titleText: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold"
  },

  mapContainer: {
    flex: 0.6
  },

  map: {
    width: "100%",
    height: "100%"
  },

  infoContainer: {
    flex: 0.3,
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20
  },

  infoText: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10
  }
});