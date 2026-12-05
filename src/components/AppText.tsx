import {
    Text as RNText,
    TextInput as RNTextInput,
    TextInputProps,
    TextProps,
} from "react-native";
import { useAppTheme } from "../theme/ThemeContext";

// Drop-in replacements for Text / TextInput that apply the chosen font style.
export function Text({ style, ...props }: TextProps) {
  const { fontFamily } = useAppTheme();
  return (
    <RNText {...props} style={[fontFamily ? { fontFamily } : null, style]} />
  );
}

export function TextInput({ style, ...props }: TextInputProps) {
  const { fontFamily } = useAppTheme();
  return (
    <RNTextInput
      {...props}
      style={[fontFamily ? { fontFamily } : null, style]}
    />
  );
}
