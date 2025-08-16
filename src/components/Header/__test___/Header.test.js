import { screen, render } from "@testing-library/react";
import Header from "../Header";


test.skip('should render same test passed into title prop', async () => {
    render(<Header title="my header" />);

    const headingText = await screen.findByText(/my header/i);
    expect(headingText).toBeInTheDocument()
})