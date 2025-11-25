import React, { useState } from "react";
import {
  Grid,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Button,
  FormControlLabel,
  Checkbox,
  RadioGroup,
  Radio,
  List,
  ListItem,
} from "@mui/material";
import Joi from "joi";
import { ApplicantsApi } from "../../Api/Applicant";
import ReCAPTCHA from "react-google-recaptcha";
import { States } from "../../Utils/IndianStates";
import { Colors } from "../../theme";
import Example1 from "../../Assets/UdyogPrintCertificate/EXAMPLE1.jpg";
import { UdyamRegistrationConstants } from "../../Utils/UdyamRegistrationConstants";
import { CaptchaKey } from "../../Utils/CaptchaKey";
const State = States;

const ReRegistrationForm = () => {
  const [formData, setFormData] = useState({
    applicantName: "",
    mobileNumber: "",
    emailId: "",
    additionalInfo: {
      uamNumber: "",
      state: "",
      changesRequired: "No",
      agreeToTerms: false,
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
          state: "",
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
      uamNumber: Joi.string().required().label("U.A.M Number"),
      state: Joi.string().required().label("State"),
      changesRequired: Joi.string()
        .valid("Yes", "No")
        .required()
        .label("Changes Required"),
      agreeToTerms: Joi.boolean()
        .valid(true)
        .required()
        .messages({ "any.only": "You must agree to the Terms of Service." }),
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
                  Udyam Re Registration Online Form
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
                    placeholder="Applicant Name"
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
                    placeholder="Mobile Number"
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
                      errors?.emailId || UdyamRegistrationConstants?.emailId
                    }
                    required
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">4. UAM Number*</Typography>

                  <TextField
                    size="small"
                    fullWidth
                    label="U.A.M Number"
                    name="uamNumber"
                    value={formData?.additionalInfo?.uamNumber}
                    onChange={handleChange}
                    error={!!errors?.uamNumber}
                    helperText={
                      errors?.uamNumber || UdyamRegistrationConstants?.uamNumber
                    }
                    required
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">5. State*</Typography>

                  <FormControl size="small" fullWidth>
                    <Select
                      name="state"
                      value={formData?.additionalInfo?.state}
                      onChange={handleChange}
                      error={!!errors?.state}
                      displayEmpty
                    >
                      <MenuItem value="">Select State</MenuItem>
                      {State?.map((stateObj, i) => (
                        <MenuItem key={stateObj.state} value={stateObj.state}>
                          {`${i + 1} ${stateObj.state}`}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {errors?.state ? (
                    <FormHelperText error>{errors?.state}</FormHelperText>
                  ) : (
                    <FormHelperText>
                      {UdyamRegistrationConstants?.state}
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Typography>
                    Do you want to make any changes in details of your existing
                    Udyog/Udyam Certificate?
                  </Typography>

                  <FormControl component="fieldset">
                    <RadioGroup
                      name="changesRequired"
                      value={formData?.additionalInfo?.changesRequired}
                      onChange={handleChange}
                      row
                    >
                      <FormControlLabel
                        value="Yes"
                        control={<Radio />}
                        label="Yes"
                      />
                      <FormControlLabel
                        value="No"
                        control={<Radio />}
                        label="No"
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="agreeToTerms"
                        checked={formData?.additionalInfo?.agreeToTerms}
                        onChange={handleChange}
                      />
                    }
                    label="I agree to the Terms of Service"
                  />
                  {errors.agreeToTerms && (
                    <Typography color="error">{errors.agreeToTerms}</Typography>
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
      <Grid item xs={12} sm={6}>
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
              Udyam Re Registration 2025
            </Typography>
          </Grid>
          <Grid item sx={{ p: 2, backgroundColor: Colors.formBgColor }}>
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

export default ReRegistrationForm;
