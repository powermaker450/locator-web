import { type Avatar } from "@mui/material";
import { type ComponentProps } from "react";

function stringToColor(string: string): string {
  let hash = 0;

  for (let i = 0; i < string.length; i++) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }

  return color;
}

function stringAvatar(name: string): ComponentProps<typeof Avatar> {
  return {
    sx: {
      bgcolor: stringToColor(name)
    },
    children: name.split(" ")[0][0] + name.split(" ")[1][0]
  };
}

export default stringAvatar;
