import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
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
import { States } from "../../Utils/IndianStates";
import ReCAPTCHA from "react-google-recaptcha";
import { ApplicantsApi } from "../../Api/Applicant";
import { UdyamRegistrationConstants } from "../../Utils/UdyamRegistrationConstants";
import Example1 from "../../Assets/UdyogPrintCertificate/EXAMPLE1.jpg";
import { CaptchaKey } from "../../Utils/CaptchaKey";
const CancelUdyamRegistration = () => {
  const State = States;
  const [formData, setFormData] = useState({
    applicantName: "",
    mobileNumber: "",
    emailId: "",
    additionalInfo: {
      udyamUamNumber: "",
      TypeOfCancellation: "",
      BusinessName: "",
      state: "",
      district: "",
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

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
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
          udyamUamNumber: "",
          TypeOfCancellation: "",
          businessName: "",
          state: "",
          district: "",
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
      udyamUamNumber: Joi.string()
        .required()
        .label("Udyam Registration Number"),
      state: Joi.string()
        .required()
        .messages({
          "string.base": '"State" should be a string.',
          "string.empty": '"State" cannot be empty.',
          "any.required": '"State" is required.',
        })
        .label("State"),
      district: Joi.string().required().messages({
        "string.base": '"District" should be a string.',
        "string.empty": '"District" cannot be empty.',
        "any.required": '"District" is required.',
      }),
      BusinessName: Joi.string().required().messages({
        "string.base": '"Business Name" should be a string.',
      }),
      TypeOfCancellation: Joi.string().required().messages({
        "string.base": '"Type Of Cancellation" should be a string.',
        "string.empty": '"Type Of Cancellation" cannot be empty.',
        "any.required": '"Type Of Cancellation" is required.',
      }),
      agreeToTerms: Joi.boolean()
        .allow(false, true)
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
                  Cancel Udyam Registration Application Form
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
                    placeholder="Email ID"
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
                    placeholder="Udyam / UAM Number"
                    name="udyamUamNumber"
                    value={formData.udyamUamNumber}
                    onChange={handleChange}
                    error={!!errors?.udyamUamNumber}
                    helperText={
                      errors?.udyamUamNumber ||
                      UdyamRegistrationConstants?.uamNumber
                    }
                    required
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">5. Business Name*</Typography>
                  <TextField
                    size="small"
                    fullWidth
                    placeholder="Business Name"
                    name="BusinessName"
                    value={formData.BusinessName}
                    onChange={handleChange}
                    error={!!errors?.BusinessName}
                    helperText={
                      errors?.BusinessName ||
                      UdyamRegistrationConstants?.businessName
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">
                    6. Type Of Cancellation*
                  </Typography>
                  <FormControl size="small" fullWidth>
                    <Select
                      name="TypeOfCancellation"
                      value={formData.additionalInfo.TypeOfCancellation}
                      onChange={handleChange}
                      error={!!errors?.TypeOfCancellation}
                      displayEmpty
                    >
                      <MenuItem value="">Select Type Of Cancellation</MenuItem>
                      <MenuItem value="no_further_need">
                        No further need
                      </MenuItem>
                      <MenuItem value="i_have_shut_down_my_business">
                        I have shut down my business
                      </MenuItem>
                      <MenuItem value="this_is_my_duplicate_UDYAM_UAM">
                        This is my duplicate UDYAM / UAM
                      </MenuItem>
                      <MenuItem value="company_owner_changed">
                        Company owner changed
                      </MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                  {errors?.TypeOfCancellation ? (
                    <FormHelperText error>
                      {errors?.TypeOfCancellation}
                    </FormHelperText>
                  ) : (
                    <FormHelperText>
                      {UdyamRegistrationConstants.TypeOfCancellation}
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">7. State*</Typography>
                  <FormControl size="small" fullWidth>
                    <Select
                      name="state"
                      value={formData.additionalInfo.state}
                      onChange={handleChange}
                      error={!!errors?.state}
                      displayEmpty
                    >
                      <MenuItem value="">Select State</MenuItem>
                      {State?.map((stateObj, i) => (
                        <MenuItem key={stateObj?.state} value={stateObj?.state}>
                          {`${i + 1} ${stateObj?.state}`}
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
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption">8. District*</Typography>
                  <FormControl size="small" fullWidth>
                    <Select
                      name="district"
                      value={formData.additionalInfo.district}
                      onChange={handleChange}
                      error={!!errors?.district}
                      displayEmpty
                    >
                      <MenuItem value="">Select District</MenuItem>

                      {formData.additionalInfo.state &&
                        State?.find(
                          (stateObj) =>
                            stateObj.state === formData.additionalInfo.state
                        )?.districts?.map((district) => (
                          <MenuItem key={district} value={district}>
                            {district}
                          </MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                  {errors?.district ? (
                    <FormHelperText error>{errors?.district}</FormHelperText>
                  ) : (
                    <FormHelperText>
                      {UdyamRegistrationConstants?.disttrict}
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} >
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
              Cancel Udyam Registration Application Form 2025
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

export default CancelUdyamRegistration;
