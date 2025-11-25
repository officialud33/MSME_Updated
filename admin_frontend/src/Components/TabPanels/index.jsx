import React, { useState } from "react";
import { Tabs, Tab, Box, Container } from "@mui/material";

const TabPanel = ({ children, value, index }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
    >
      {value === index && <Container maxWidth="lg" sx={{py:{md:6}}}>{children}</Container>}
    </div>
  );
};

export default TabPanel;
