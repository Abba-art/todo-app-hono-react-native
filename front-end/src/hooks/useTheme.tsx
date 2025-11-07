import { useContext } from "react"
import { ThemeContext } from "./useThemeContext"

export function useTheme() {
  return useContext(ThemeContext)
}
