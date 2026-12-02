import { fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'
import { LANGUAGE_STORAGE_KEY } from './i18n/language'

describe('academic homepage and personal space', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.replaceState({}, '', '/')
  })

  it('opens the academic homepage by default and links to the original personal space', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: /Fei Zha/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Publications' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^ContextRenderer:/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^GameWM:/ })).toBeInTheDocument()
    expect(screen.getByText('Technical Report', { exact: true })).toBeInTheDocument()
    expect(screen.getByText(/Easy3E: Feed-Forward 3D Asset Editing/)).toBeInTheDocument()
    expect(screen.getByText(/Mixture-of-Experts Operator Transformer/)).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Project page' }).map((link) => link.getAttribute('href'))).toEqual([
      'https://rainzor.github.io/contextrenderer/',
      'https://game-world-model.github.io/',
      'https://ustc3dv.github.io/Easy3E/'
    ])
    for (const paper of screen.getAllByRole('article')) {
      expect(within(paper).getByRole('img')).toHaveAttribute('src', expect.stringMatching(/\.webp$/))
    }
    expect(screen.getByRole('link', { name: /Personal space/ })).toHaveAttribute('href', '?view=personal')
  })

  it('retains the original site at the personal-space URL and offers a way back', () => {
    window.history.replaceState({}, '', '/?view=personal')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Featured Projects' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Academic homepage/ })).toHaveAttribute('href', '/')
  })

  it('switches languages and remembers the choice for both views', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '中' }))

    expect(screen.getByRole('heading', { level: 1, name: /查飞/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '论文' })).toBeInTheDocument()
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('zh')
    expect(document.documentElement).toHaveAttribute('lang', 'zh')
  })
})
