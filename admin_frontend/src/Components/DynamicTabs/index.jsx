import { Box, Container, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import TabPanel from "../TabPanels";

const DynamicTabs = ({ options }) => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" ,}}>
      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Container maxWidth="lg">

        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="dynamic tabs with components"
        >
          {options.map((option, index) => (
            <Tab
              key={index}
              label={option.label}
              id={`tab-${index}`}
              aria-controls={`tabpanel-${index}`}
            />
          ))}
        </Tabs>
        </Container>
      </Box>

      {/* Tab Panels */}
      {options.map((option, index) => (
        <TabPanel key={index} value={value} index={index} >
          {<option.component />}
        </TabPanel>
      ))}
    </Box>
  );
};
export default DynamicTabs;
