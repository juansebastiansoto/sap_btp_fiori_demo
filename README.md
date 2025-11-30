# fioridemo

An SAP Fiori application demo showcasing **SAPUI5 development in SAP Business Application Studio (BAS)** on **SAP Business Technology Platform (BTP)**.

The app uses the **Northwind OData service**, configured as an **OData destination in SAP BTP**, as its backend.

---

## Author & Contact

**Author:** Sebastian Soto  

- 📧 Email: [sebastiansoto@freeit.com.ar](mailto:sebastiansoto@freeit.com.ar)  
- 💼 LinkedIn: <https://www.linkedin.com/in/juansebastiansoto/>  
- 🐙 GitHub: <https://github.com/juansebastiansoto>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technical Stack](#technical-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Create the App](#create-sap-fiori-free-style-app)
  - [Clone the repository](#clone-the-repository)
  - [Import this repo](#import-this-repo)

---

## Overview

- **Application Name:** `fioridemo`  
- **Title:** SAP Fiori Demo  
- **Description:** Demonstration of SAPUI5 development in SAP Business Application Studio on SAP BTP using the Northwind OData service as backend.  
- **Type:** SAP Fiori freestyle application (SAPUI5)  
- **Backend:** Northwind OData service configured as an OData destination in SAP BTP  

This project is intended as a **learning and demo application** to illustrate how to:

- Develop SAPUI5 apps in **SAP Business Application Studio**
- Consume **OData services (Northwind)** via **BTP destinations**
- Run and test the app using the **UI5 tooling** and Node.js

---

## Features

- SAPUI5 freestyle application generated with **SAP Fiori tools – App Generator**
- Uses the **`sap_horizon`** theme (latest SAP Fiori design language)
- Integration with **Northwind OData** via a configured BTP destination
- Ready-to-run with **`npm start`** using the UI5 tooling configuration

---

## Technical Stack

**Frontend**

- SAPUI5 / SAP Fiori (freestyle)
- UI5 Theme: `sap_horizon`
- UI5 Version: `1.142.0`

**Backend**

- Northwind OData service
- Exposed as an **OData destination** in **SAP BTP**
- Consumed from SAP Business Application Studio

**Tooling**

- SAP Business Application Studio (BAS)
- SAP Fiori tools – App Generator
- Node.js & npm
- UI5 Tooling (`ui5.yaml`)

---

## Prerequisites

1. Access to **SAP Business Application Studio** on **SAP BTP**.

2. A configured **OData destination** in SAP BTP pointing to the **Northwind OData service**.  
   - The destination should be reachable from SAP Business Application Studio.

---

## Getting Started

### Create SAP Fiori Free Style App

https://discovery-center.cloud.sap/card/3fdc5280-bf00-4764-97ab-fdc10bd1542b

### Clone the repository

From the SAP BAS terminal clone the repo 
```bash
git clone https://github.com/juansebastiansoto/sap_btp_fiori_demo.git
cd fioridemo
```

Or import manually

### Import this repo

https://help.sap.com/docs/bas/sap-business-application-studio/importing-projects