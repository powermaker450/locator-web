import { useMemo, useState, type ComponentProps } from 'react'
import './App.css'
import { AppBar, Avatar, BottomNavigation, BottomNavigationAction, Box, Typography } from '@mui/material'
import "maplibre-gl/dist/maplibre-gl.css";
import MapIcon from "@mui/icons-material/Map";
import PeopleIcon from "@mui/icons-material/People";
import Map, { Marker, Popup } from 'react-map-gl/maplibre';
import stringAvatar from './util/stringAvatar';

type MapProps = ComponentProps<typeof Map>;
type BoxProps = ComponentProps<typeof Box>;

interface AppStyleSheet {
  appBarBox: BoxProps["sx"];
  navigationBarBox: BoxProps["sx"];
  viewBox: BoxProps["sx"];
  appBar: ComponentProps<typeof AppBar>["sx"];
  map: ComponentProps<typeof Map>["style"];
}

const App = () => {
  const pos = {
    latitude: 40.755389,
    longitude: -73.644898
  };

  const [viewState, setViewState] = useState<MapProps>({
    ...pos,
    zoom: 14
  });

  const [navigationValue, setNavigationValue] = useState(0);
  const onNavigationValueChange: ComponentProps<typeof BottomNavigation>["onChange"] = (_, newValue) => {
    setNavigationValue(newValue);
  }

  const mapStyle = useMemo<MapProps["mapStyle"]>(
    () => ({
      version: 8,
      sources: {
        "raster-tiles": {
          type: "raster",
          tiles: [
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          ],
          tileSize: 256,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
      },
      layers: [
        {
          id: "simple-tiles",
          type: "raster",
          source: "raster-tiles",
          minzoom: 0,
          maxzoom: 22
        }
      ],
    }),
    []
  );

  const styles: AppStyleSheet = {
    appBarBox: {
      flexGrow: 1,
      position: "static",
      top: 0,
      left: 0,
      right: 0
    },
    navigationBarBox: {
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0
    },
    viewBox: {
      height: "100vh"
    },
    appBar: {
      display: "flex",
      flexDirection: "row",
      padding: "10px"
    },
    map: {
      height: "100%"
    }
  };

  const map = (
    <Map
      {...viewState}
      onMove={e => setViewState(e.viewState)}
      mapStyle={mapStyle}
      attributionControl={false}
      style={styles.map}
    >
      <Marker {...pos} anchor="bottom">
        <Avatar {...stringAvatar("Daevaraj Nallathamby")} />
      </Marker>
    </Map>
  );

  const contacts = <Typography>Nothing but chickens!</Typography>;

  const routes = [map, contacts];

  return (
    <>
      <Box sx={styles.appBarBox}>
        <AppBar sx={styles.appBar}>
          <Typography variant="h6">Locator</Typography>
        </AppBar>
      </Box>

      <Box sx={styles.viewBox}>
        {routes[navigationValue]}
      </Box>

      <Box sx={styles.navigationBarBox}>
        <BottomNavigation
          showLabels
          value={navigationValue}
          onChange={onNavigationValueChange}
        >
          <BottomNavigationAction label="Map" icon={<MapIcon />} />
          <BottomNavigationAction label="People" icon={<PeopleIcon />} />
        </BottomNavigation>
      </Box>
    </>
  )
}

export default App
