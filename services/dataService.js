const axios = require("axios");

async function getInnovationClubData(fromDate, toDate) {
  const response = await axios.get(
    "https://innovation-club-delta.vercel.app/api/seeData/innovationClub",
    {
      params: { fromDate, toDate }
    }
  );

  return response.data.data || [];
}

module.exports = { getInnovationClubData };