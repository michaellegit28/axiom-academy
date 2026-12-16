// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SITE_URL, ShareButton } from './ShareButton';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  Reflect.deleteProperty(navigator, 'share');
});

describe('ShareButton', () => {
  it('copies the site link when the device has no share sheet', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

    render(<ShareButton />);
    fireEvent.click(screen.getByRole('button', { name: /share this site/i }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(SITE_URL));
    expect(await screen.findByText('Link copied')).toBeTruthy();
  });

  it('uses the native share sheet when it is available', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', { value: share, configurable: true });

    render(<ShareButton />);
    fireEvent.click(screen.getByRole('button', { name: /share this site/i }));

    await waitFor(() => expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: SITE_URL })));
  });
});
