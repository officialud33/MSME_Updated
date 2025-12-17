import {
  Button,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { Colors } from "../../theme";
import Joi from "joi";
import { ApplicantsApi } from "../../Api/Applicant";
import ReCAPTCHA from "react-google-recaptcha";
import { UdyamRegistrationConstants } from "../../Utils/UdyamRegistrationConstants";
import Example1 from "../../Assets/UdyogPrintCertificate/EXAMPLE1.jpg"
import { CaptchaKey } from "../../Utils/CaptchaKey";
const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    applicantName: "",
    mobileNumber: "",
    emailId: "",
    additionalInfo: {
      enquiryType: "",
    },
  });
  const [category, setCategory] = useState("OMNH");
  const [errors, setErrors] = useState({});
  const [recaptchaValue, setRecaptchaValue] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    setFormData((prev) => {
      if (name in prev) {
        return { ...prev, [name]: newValue };
      } else if (name in prev.additionalInfo) {
        return {
          ...prev,
          additionalInfo: {
            ...prev.additionalInfo,
            [name]: newValue,
          },
        };
      }
      return prev;
    });

    validateField(name, newValue);
  };

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  const validateField = (name, value) => {
    let fieldSchema;

    if (name in formData) {
      fieldSchema = schema.extract(name);
    } else if (name in formData.additionalInfo) {
      fieldSchema = schema.extract("additionalInfo").extract(name);
    }

    if (fieldSchema) {
      const { error } = fieldSchema.validate(value);
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: error ? error.message : "",
      }));
    }
  };
  const validateFormData = () => {
    const { error } = schema.validate(formData, { abortEarly: false });

    if (error) {
      const newErrors = {};

      error.details.forEach((detail) => {
        let field = detail.path.join(".");
        if (field.startsWith("additionalInfo.")) {
          field = field.replace("additionalInfo.", "");
        }
        newErrors[field] = detail.message;
      });

      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!recaptchaValue) {
      alert("Please complete the reCAPTCHA.");
      return;
    }
    if (!validateFormData()) {
      alert("Please add correct information");
      return;
    }
    try {
      const postData = { ...formData, category };
      const res = await ApplicantsApi.addApplicants(postData);
      if (res?.message) {
        alert("Application submitted successfully");
      }
    } catch (error) {
      if (error?.response?.status === 500) {
        alert("Failed to submit the application. Please try again later.");
      }
    } finally {
      setFormData({
        applicantName: "",
        mobileNumber: "",
        emailId: "",
        additionalInfo: {
          uamNumber: "",
          enquiryType: "",
          changesRequired: "No",
          agreeToTerms: false,
        },
      });
    }
  };
  const schema = Joi.object({
    applicantName: Joi.string()
      .min(3)
      .max(50)
      .required()
      .label("Applicant Name"),
    mobileNumber: Joi.string()
      .pattern(/^[0-9]{10}$/)
      .required()
      .label("Mobile Number")
      .messages({
        "string.pattern.base": "Mobile Number must be exactly 10 digits.",
      }),
    emailId: Joi.string()
      .email({ tlds: { allow: false } })
      .required()
      .label("Email ID"),
    additionalInfo: Joi.object({
      enquiryType: Joi.string().required().label("Enquiry Type"),
    }).required(),
  });
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid
              container
              spacing={2}
              ml={2}
              mt={2}
              sx={{ border: `1px solid ${Colors.dividerColor}` }}
            >
              <Grid
                item
                xs={12}
                sx={{ bgcolor: Colors.secondary, p: "8px 16px!important" }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: Colors.white }}
                  textAlign="start"
                >
                  Enquiry Form
                </Typography>
              </Grid>
              <Grid
                container
                sx={{ p: 2, backgroundColor: Colors.formBgColor, ml: 0, pl: 0 }}
                spacing={2}
              >
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">1. Name of Owner*</Typography>
                  <TextField
                    size="small"
                    fullWidth
                    label="Applicant Name"
                    name="applicantName"
                    value={formData.applicantName}
                    onChange={handleChange}
                    error={!!errors?.applicantName}
                    helperText={
                      errors?.applicantName ||
                      UdyamRegistrationConstants?.applicantName
                    }
                    required
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">2. Mobile Number*</Typography>
                  <TextField
                    size="small"
                    fullWidth
                    label="Mobile Number"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    error={!!errors?.mobileNumber}
                    helperText={
                      errors?.mobileNumber ||
                      UdyamRegistrationConstants?.mobileNumber
                    }
                    required
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">3. E-mail ID*</Typography>
                  <TextField
                    size="small"
                    fullWidth
                    label="Email ID"
                    name="emailId"
                    value={formData.emailId}
                    onChange={handleChange}
                    error={!!errors?.emailId}
                    helperText={
                      errors?.emailId || UdyamRegistrationConstants?.email
                    }
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">4. Enquiry Type*</Typography>
                  <FormControl size="small" fullWidth>
                    <InputLabel id="enquiryType">Enquiry Type</InputLabel>
                    <Select
                      labelId="enquiryType"
                      name="enquiryType"
                      label="Enquiry Type"
                      value={formData?.additionalInfo?.enquiryType}
                      onChange={handleChange}
                      error={!!errors?.enquiryType}
                    >
                      <MenuItem
                        value={"udyam-registration"}
                      >{`Udyam Registration`}</MenuItem>
                      <MenuItem
                        value={"udyam-re-registration"}
                      >{`Udyam Re Registration`}</MenuItem>
                      <MenuItem
                        value={"udyam-certificate-update"}
                      >{`Udyam Certificate Update`}</MenuItem>
                      <MenuItem
                        value={"cancel-udyam-registration"}
                      >{`Cancel Udyam Registration`}</MenuItem>
                      <MenuItem value={"0ther"}>{`Other`}</MenuItem>
                    </Select>
                  </FormControl>
                  {errors?.enquiryType ? (
                    <FormHelperText error>{errors?.enquiryType}</FormHelperText>
                  ) : (
                    <FormHelperText>
                      {UdyamRegistrationConstants?.enquiryType}
                    </FormHelperText>
                  )}
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <ReCAPTCHA
                sitekey={CaptchaKey}
                onChange={handleRecaptchaChange}
              />
            </Grid>
          </Grid>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Submit
          </Button>
        </form>
      </Grid>
      <Grid item xs={12} sm={6} pl={2}>
        <Grid
          item
          spacing={2}
          sx={{ border: `1px solid ${Colors.dividerColor}` }}
        >
          <Grid
            item
            xs={12}
            sx={{ bgcolor: Colors.secondary, p: "8px 16px!important" }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: Colors.white }}
              textAlign="start"
            >
              Enquiry Form
            </Typography>
          </Grid>
          <Grid item sx={{ p: 2 }}>
            <img
              src={Example1}
              alt="Udyam Registration"
              style={{
                width: "100%",
                maxWidth: "100%",
                height: "auto",
              }}
            />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default EnquiryForm;
