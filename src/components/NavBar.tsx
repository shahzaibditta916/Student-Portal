import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Button, Navbar, Nav, Container } from 'react-bootstrap'

const THEME_KEY = 'eap:theme'

export default function NavBar() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark'
    } catch {
      return false
    }
  })
  const loc = useLocation()

  useEffect(() => {
    document.body.classList.toggle('dark-mode', dark)
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light')
  }, [dark])

  return (
    <Navbar bg={dark ? 'dark' : 'light'} variant={dark ? 'dark' : 'light'} expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">
          EAP Portal
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto" activeKey={loc.pathname}>
            <Nav.Link as={Link} to="/">Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/metrics">Metrics</Nav.Link>
            <Nav.Link as={Link} to="/matrix">Matrix</Nav.Link>
            <Nav.Link as={Link} to="/settings">Settings</Nav.Link>
          </Nav>
          <div className="d-flex align-items-center">
            <Button variant={dark ? 'outline-light' : 'outline-dark'} size="sm" onClick={() => setDark(d => !d)}>
              {dark ? 'Light' : 'Dark'}
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
