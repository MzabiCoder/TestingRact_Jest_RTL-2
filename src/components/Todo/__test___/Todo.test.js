import Todo from "../Todo"
import { render, screen } from "@testing-library/react"
import { BrowserRouter } from "react-router-dom/cjs/react-router-dom.min"

const Wrapper = () => <BrowserRouter>
    <Todo />
</BrowserRouter>;

describe('Todo', () => {
    test('shuld render test ', async () => {
        render(<Wrapper />)
    });



})