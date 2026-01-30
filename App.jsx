import Item from "./Item";
// import { useContext, useState } from "react";

import { useContext, useRef, useState, } from "react";
import {
	DarkMode as DarkModeIcon,
	LightMode as LightModeIcon,
	Add as AddIcon,
} from "@mui/icons-material"
import {
	AppBar,
	Toolbar,
	Typography,
	Badge,
	IconButton,
	List,
	Container,
	Divider,
	OutlinedInput,
} from "@mui/material"
import { AppContext } from "./AppProvider";

	export default function App() {
	const {mode, setMode } = useContext(AppContext);

	const inputRef = useRef();
	const [data, setData] = useState( [
		{id:3, name:"Reo", done: true},
		{id:2, name:"Yuri", done: false},
		{id:1, name:"Kaido", done: true},
	])

	const add = () => {
		const name = inputRef.current.value;
		if (name == "") {
			return false;
		}

		const id = data[0].id + 1;
		
		setData([
			{id,name, done:false} ,...data
		])
	}

		const remove = id => {
			setData(
				data.filter(item=> 
					item.id !== id
				)
			)
		}

		const toggle = id => {
			setData(
				data.map(item => {
					if(item.id == id) item.done = !item.done;
					return item;
				})
			)
	}

	return (
		<div>
		<AppBar position="static">
			<Toolbar>
				<Typography sx={{flexGrow: 1}}>
					<Badge badgeContent={data.filter(item=> !item.done ).length} color="error">
						ToDo.com
					</Badge>
				</Typography>
				
				{ mode == "dark" ? 
				(
					<IconButton onClick={()=> setMode("light")}>
						<LightModeIcon/>
					</IconButton>
				) : (
					<IconButton onClick={()=> setMode("dark")}>
						<DarkModeIcon/>
					</IconButton>

				)
			}
				
			</Toolbar>
		</AppBar>

		<Container maxWidth="sm" sx={{mt:4}}>
			<form onSubmit={(e)=>{
				e.preventDefault();
				add();
				e.currentTarget.reset();

				
			}}>
				<OutlinedInput
				inputRef={inputRef}
				fullWidth
				
				sx={{mt: 4}}
				endAdornment={
					<IconButton type="submit">
						<AddIcon/>
					</IconButton>
				}
				/>
			</form>

			<List>
				{data
				.filter(item => !item.done)
				.map(item => (
					<Item key={item.id}
					item={item}
					remove={remove}
					 toggle={toggle}/>
				))}
			</List>

			<Divider/>

			<List>
				{data
				.filter(item => item.done)
				.map(item => (
					<Item key={item.id}
					item={item}
					remove={remove}
					 toggle={toggle}/>
				))}
			</List>
		</Container>
		</div>
	)
}