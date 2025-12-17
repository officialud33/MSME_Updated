import PerformRequest from "..";

export const userAuthAPI = {
    login: async (body) => {
       let headers={Authorization:localStorage.getItem('Token')};
      return await PerformRequest(`login`, "POST", body, null,true);
    },
  };
  