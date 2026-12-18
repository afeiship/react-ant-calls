import { fireEvent, render, screen } from '@testing-library/react';
import { CallsProvider, useCalls } from '../src';
import { Alert } from '../src/alert';
import { Confirm } from '../src/confirm';

describe('useCalls imperative invocation', () => {
  it('exposes the callable .call entry, not the Root component', () => {
    function Probe() {
      const calls = useCalls();
      return (
        <div>
          <span data-testid="alert-is-call">{String(calls.alert === Alert.call)}</span>
          <span data-testid="confirm-is-call">{String(calls.confirm === Confirm.call)}</span>
        </div>
      );
    }
    render(
      <CallsProvider>
        <Probe />
      </CallsProvider>
    );
    expect(screen.getByTestId('alert-is-call')).toHaveTextContent('true');
    expect(screen.getByTestId('confirm-is-call')).toHaveTextContent('true');
  });

  it('opens an antd modal when alert is invoked from an event handler', async () => {
    function Demo() {
      const { alert } = useCalls();
      return <button onClick={() => alert({ title: '警告', content: '回归测试弹窗' })}>open</button>;
    }
    render(
      <CallsProvider>
        <Demo />
      </CallsProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'open' }));
    expect(await screen.findByText('回归测试弹窗')).toBeInTheDocument();
  });
});
