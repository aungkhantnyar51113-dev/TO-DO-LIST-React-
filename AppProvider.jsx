
import { createContext , useState} from "react";
import { createTheme } from "@mui/material";
import {ThemeProvider} from "@mui/material/styles";
import App from "./App";
import { CssBaseline } from "@mui/material";

export const AppContext = createContext();


export default function AppPovider() {
	const [ mode , setMode ] = useState("dark");


	const theme = createTheme({
		palette : {mode}
	})

	return (
		<AppContext.Provider value={{mode, setMode}}>
			<ThemeProvider theme={theme}>
				<App/>
				<CssBaseline/>
			</ThemeProvider>
		</AppContext.Provider>
	)
}