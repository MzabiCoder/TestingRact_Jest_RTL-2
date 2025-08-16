import { screen, render, fireEvent } from "@testing-library/react";
import AddInput from "../AddInput"


describe.skip('AddInout', () => {
    test('should render input element', async () => {
        render(<AddInput todos={[]} setTodos={jest.fn()} />);

        const inputElement = screen.getByPlaceholderText(/add a new task herE.../i);
        // fireEvent.change(inputElement, { target: { value: 'Go Grocery Shopping' } });
        // expect(inputElement.value).toBe('Go Grocery Shopping');

        const button = screen.getByRole('button', { name: /Add/i })

        fireEvent.click(button);

        expect(inputElement.value).toBe('')
    })
})
