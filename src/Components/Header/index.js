import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Container, Navbar, Nav, NavDropdown } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignOutAlt, faThLarge } from '@fortawesome/free-solid-svg-icons';
import { UserContex } from '../../Context/UserContex.js';
import Brand from './Brand.js';
import ThemeSwitcher from '../../theme/ThemeSwitcher.js';
import { INTERNAL_MENU, EXTERNAL_MENU } from './menu.js';
import estilos from './Header.module.css';

const initialsOf = (name) => String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || '?';

const Header = () => {
    const { isAuthenticated, userLogout, dataUser, loading } = React.useContext(UserContex);
    const { pathname } = useLocation();
    const [expanded, setExpanded] = React.useState(false);

    if (!isAuthenticated()) return null;

    const menu = dataUser?.type === 'external' ? EXTERNAL_MENU : INTERNAL_MENU;
    const close = () => setExpanded(false);
    const isActive = (section) => section.items.some((item) => item.to === pathname);

    return (
        <Navbar expand="lg" fixed="top" className={estilos.navbar} expanded={expanded} onToggle={setExpanded}>
            <Container fluid className={estilos.inner}>
                <Navbar.Brand as={Link} to="/" onClick={close} className="me-4">
                    <Brand />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar" className={estilos.toggle} />

                <Navbar.Collapse id="main-navbar">
                    {!loading && (
                        <Nav className="me-auto">
                            <Nav.Link as={Link} to="/home/painel" onClick={close} className={[estilos.navLink, ['/', '/home/painel'].includes(pathname) ? estilos.active : ''].join(' ')}>
                                <FontAwesomeIcon icon={faThLarge} className={estilos.navIcon} /> Início
                            </Nav.Link>

                            {menu.map((section) => (
                                <NavDropdown
                                    key={section.title}
                                    id={`menu-${section.title}`}
                                    className={[estilos.navDropdown, isActive(section) ? estilos.active : ''].join(' ')}
                                    title={<><FontAwesomeIcon icon={section.icon} className={estilos.navIcon} /> {section.title}</>}
                                >
                                    {section.items.map((item) => (
                                        <React.Fragment key={item.to}>
                                            {item.divider && <NavDropdown.Divider />}
                                            <NavDropdown.Item as={Link} to={item.to} onClick={close} active={item.to === pathname}>
                                                <FontAwesomeIcon icon={item.icon} fixedWidth className={estilos.itemIcon} /> {item.label}
                                            </NavDropdown.Item>
                                        </React.Fragment>
                                    ))}
                                </NavDropdown>
                            ))}
                        </Nav>
                    )}

                    <Nav className="ms-auto">
                        <NavDropdown
                            id="menu-usuario"
                            align="end"
                            className={estilos.userDropdown}
                            title={(
                                <span className={estilos.user}>
                                    <span className={estilos.avatar}>{initialsOf(dataUser?.name)}</span>
                                    <span className={estilos.userName}>{dataUser?.name ?? 'Usuário'}</span>
                                </span>
                            )}
                        >
                            {dataUser?.email && <NavDropdown.ItemText className={estilos.userEmail}>{dataUser.email}</NavDropdown.ItemText>}
                            {dataUser?.email && <NavDropdown.Divider />}
                            <NavDropdown.Header className={estilos.themeLabel}>Tema</NavDropdown.Header>
                            <div className={estilos.themeSwitcher}><ThemeSwitcher /></div>
                            <NavDropdown.Divider />
                            <NavDropdown.Item onClick={() => { close(); userLogout(); }}>
                                <FontAwesomeIcon icon={faSignOutAlt} fixedWidth className={estilos.itemIcon} /> Sair
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;
