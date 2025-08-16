import { render, screen } from "@testing-library/react";
import TodoFooter from "../TodoFooter";
import { BrowserRouter } from "react-router-dom/cjs/react-router-dom.min";

const Wrapper = ({ numberOfIncompleteTasks }) => <BrowserRouter>
    <TodoFooter numberOfIncompleteTasks={numberOfIncompleteTasks} />
</BrowserRouter>



test('should render the correct amount of incomplete tasks', async () => {
    render(<Wrapper numberOfIncompleteTasks={1} />);
    const Elements = screen.getByText(/1 task left/i);
    expect(Elements).toBeInTheDocument()

})

test('should render the correct amount of incomplete tasks', async () => {
    render(<Wrapper numberOfIncompleteTasks={1} />);
    const Elements = screen.getByText(/1 task left/i);
    expect(Elements).toBeVisible()

})