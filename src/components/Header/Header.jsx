import { Grid, Typography } from "@mui/material";
import logo from "../../assets/logo.svg";
import styles from "./header.module.css";
import { ChevronRight } from "@mui/icons-material";
import { Fragment, useState } from "react";

const menu = [
  {
    title: "Products",
    dropdownMenu: [
      {
        sectionTitle: "Payments",
        menu: [
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
        ],
      },
      {
        sectionTitle: "Revenu",
        menu: [
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
        ],
      },
      {
        sectionTitle: "Money Management",
        menu: [
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
        ],
      },
    ],
  },
  {
    title: "Solutions",
    dropdownMenu: [
      {
        sectionTitle: "Payments",
        menu: [
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
        ],
      },
      {
        sectionTitle: "Revenu",
        menu: [
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
          {
            title: "Payments",
            desc: "Online Payments",
          },
        ],
      },
    ],
  },
  {
    title: "Developers",
    dropdownMenu: [],
  },
  {
    title: "Resources",
    dropdownMenu: [],
  },
  {
    title: "Pricing",
    dropdownMenu: [],
  },
];

function Header() {
  const [dropdownIndex, setDropdownIndex] = useState(-1);

  return (
    <header style={{ position: "relative" }}>
      <Grid container justifyContent="space-between">
        <Grid size="auto">
          <nav className={styles.nav}>
            <ul>
              <li>
                <a href="">
                  <img src={logo} alt="logo" />
                </a>
              </li>
              {menu.map((item, index) => (
                <li
                  onMouseOver={() => {
                    setDropdownIndex(index);
                  }}
                  onMouseLeave={() => {
                    setDropdownIndex(-1);
                  }}
                  key={item.title}
                >
                  <a href="">
                    {item.title}{" "}
                    {item.dropdownMenu.length > 0 && (
                      <ChevronRight
                        fontSize="small"
                        style={{
                          transform: "rotate(90deg)",
                        }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Grid>
        <Grid size="auto">
          <nav className={`${styles.nav} ${styles.navRight}`}>
            <ul>
              <li>
                <a className={styles.signInButton} href="">
                  Sign in
                  <ChevronRight fontSize="small" />
                </a>
              </li>
              <li>
                <a className={styles.contactSalesButton} href="">
                  Contact sales
                  <ChevronRight fontSize="small" />
                </a>
              </li>
            </ul>
          </nav>
        </Grid>
      </Grid>
      <div
        style={{
          width: menu[dropdownIndex]?.dropdownMenu.length * 300,
          ...(menu[dropdownIndex]?.dropdownMenu.length > 0
            ? { opacity: 1, pointerEvents: "all", transform: "translateY(0)" }
            : {
                opacity: 0,
                pointerEvents: "none",
                transform: "translateY(-20px)",
              }),
        }}
        className={styles.dropdownWrapper}
      >
        {menu.map((menuItem, index) => {
          return (
            <div
              key={index}
              style={{
                ...(index === dropdownIndex
                  ? { opacity: 1, pointerEvents: "all" }
                  : { opacity: 0, pointerEvents: "none" }),
              }}
              className={styles.dropdownContainer}
            >
              {menuItem.dropdownMenu.map((item) => (
                <div className={styles.dropdownSection}>
                  <Typography variant="h6">{item.sectionTitle}</Typography>
                  <div className={styles.dropdownMenu}>
                    {item.menu.map((menuItem) => (
                      <div
                        key={menuItem.title}
                        className={styles.dropdownMenuItem}
                      >
                        <Typography
                          style={{ fontWeight: 500 }}
                          variant="subtitle1"
                        >
                          {menuItem.title}
                        </Typography>
                        <Typography
                          className={styles.dropdownMenuItemDesc}
                          variant="body2"
                        >
                          {menuItem.desc}
                        </Typography>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </header>
  );
}

export default Header;
