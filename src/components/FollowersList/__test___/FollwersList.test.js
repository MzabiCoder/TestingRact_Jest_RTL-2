import { render, screen } from "@testing-library/react";
import FollwersList from "../FollowersList"
import { BrowserRouter } from "react-router-dom/cjs/react-router-dom.min";


const Wrapper = () => <BrowserRouter>
    <FollwersList />
</BrowserRouter>;



describe.skip('FollwerList', () => {
    test('Should render same text passed into title prop', async () => {
        render(<Wrapper />);
        const listItems = await screen.findAllByTestId(/follower-item/);
        expect(listItems.length).toBe(4)

    })
})
