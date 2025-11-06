import { Box, Button, Grid, Typography } from "@mui/material";
import banner from "../../assets/banner.png";
import { ChevronRight } from "@mui/icons-material";

function HeroBanner() {
  return (
    <Grid container spacing={2} alignItems="center">
      <Grid size={7}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <Typography variant="h2" sx={{ fontWeight: 700, fontSize: 84 }}>
            Financial infrastructure to grow your revenue
          </Typography>
          <Typography variant="subtitle1" style={{ fontSize: 18 }}>
            Join the millions of companies that use Stripe to accept payments
            online and in person, embed financial services, power custom revenue
            models, and build a more profitable business.
          </Typography>
          <div>
            <Button
              sx={{
                backgroundColor: "#0a2540",
                borderRadius: "20px",
                padding: "6px 16px",
                textTransform: "capitalize",
                fontSize: "15px",
              }}
              variant="contained"
              endIcon={<ChevronRight />}
            >
              Request an invite
            </Button>
          </div>
        </Box>
      </Grid>
      <Grid size={5}>
        <img
          src={banner}
          style={{ maxWidth: "100%", height: "auto" }}
          alt="hero banner"
        />
      </Grid>
    </Grid>
  );
}

export default HeroBanner;
