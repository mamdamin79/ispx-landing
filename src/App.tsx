import {
  AppBar,
  alpha,
  Box,
  Button,
  Chip,
  CssBaseline,
  Paper,
  Stack,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";

const LEFT_DRAWER_WIDTH = 250;
const RIGHT_DRAWER_WIDTH = 300;

const navItems = [
  "صفحه اصلی",
  "درباره سامانه",
  "فهرست اعضا",
  "ثبت نام",
  "پرسش های متداول",
  "ارتباط با ما",
];

const sideMenu = [
  "معرفی سامانه",
  "خدمات الکترونیکی",
  "فرآیند عضویت",
  "اطلاعیه ها",
  "اسناد و مقررات",
];

const quickLinks = [
  "راهنمای ثبت نام",
  "آخرین اطلاعیه ها",
  "مستندات",
  "فرصت های همکاری",
];

const stats = [
  { value: "۲۴۵+", label: "شرکت عضو" },
  { value: "۵۸", label: "پروژه فعال" },
  { value: "۹۲%", label: "رضایت کاربران" },
];

function App() {
  const theme = useTheme();

  return (
    <>
      <CssBaseline />

      <Box
        dir="rtl"
        sx={{
          minHeight: "100vh",
          background: `
            radial-gradient(circle at top right, ${alpha(
              "#1d4ed8",
              0.08
            )}, transparent 22%),
            linear-gradient(180deg, #f4f7fb 0%, #eef3f8 100%)
          `,
        }}
      >
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: alpha("#ffffff", 0.86),
            color: "#0f172a",
            backdropFilter: "blur(14px)",
            boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
          }}
        >
          <Toolbar
            sx={{
              minHeight: { xs: 128, sm: 112, md: 96 },
              px: { xs: 2, md: 3 },
              py: { xs: 1.5, sm: 2 },
              gap: { xs: 1.5, md: 2 },
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Paper
              elevation={0}
              sx={{
                width: { xs: "100%", md: RIGHT_DRAWER_WIDTH },
                maxWidth: { md: RIGHT_DRAWER_WIDTH },
                height: { xs: 52, sm: 56, md: 58 },
                px: 2.5,
                borderRadius: 3.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #163a63 0%, #21558f 100%)",
                color: "#fff",
                fontWeight: 800,
                letterSpacing: 0.3,
                flexShrink: 0,
                boxShadow: "0 18px 36px rgba(22, 58, 99, 0.24)",
                order: { xs: 1, md: 1 },
              }}
            >
              نشان سامانه
            </Paper>

            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                order: { xs: 3, md: 2 },
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: "#16324f",
                  mb: { xs: 1, md: 1.5 },
                  px: { xs: 1, sm: 2 },
                  textAlign: "center",
                  fontSize: { xs: "1rem", sm: "1.1rem", md: "1.25rem" },
                  lineHeight: 1.7,
                }}
              >
                برنامه توسعه نظام مبادلات پیمانکاری فرعی ایران
              </Typography>

              <Stack
                direction="row"
                spacing={{ xs: 0.8, sm: 1 }}
                useFlexGap
                flexWrap="wrap"
                justifyContent="center"
                alignItems="center"
                sx={{ width: "100%", maxWidth: 760 }}
              >
                {navItems.map((item, index) => (
                  <Button
                    key={item}
                    size="small"
                    variant={index === 0 ? "contained" : "text"}
                    sx={{
                      minWidth: 0,
                      borderRadius: 999,
                      px: { xs: 1.6, sm: 2.2 },
                      py: { xs: 0.7, sm: 0.9 },
                      fontWeight: 700,
                      fontSize: { xs: "0.72rem", sm: "0.82rem" },
                      color: index === 0 ? "#fff" : "#334155",
                      bgcolor: index === 0 ? "#163a63" : alpha("#ffffff", 0.72),
                      boxShadow:
                        index === 0
                          ? "0 12px 26px rgba(22, 58, 99, 0.20)"
                          : "0 8px 22px rgba(15, 23, 42, 0.06)",
                      "&:hover": {
                        bgcolor: index === 0 ? "#112f4f" : "#ffffff",
                        boxShadow:
                          index === 0
                            ? "0 14px 30px rgba(22, 58, 99, 0.24)"
                            : "0 12px 26px rgba(15, 23, 42, 0.08)",
                      },
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </Stack>
            </Box>

            <Box
              sx={{
                width: { xs: "100%", md: LEFT_DRAWER_WIDTH },
                display: "flex",
                justifyContent: "center",
                flexShrink: 0,
                order: { xs: 2, md: 3 },
              }}
            >
              <Button
                variant="contained"
                sx={{
                  width: { xs: "100%", sm: "auto" },
                  minWidth: { sm: 160 },
                  height: { xs: 52, sm: 56, md: 58 },
                  px: 4,
                  borderRadius: 999,
                  bgcolor: "#163a63",
                  color: "#fff",
                  fontWeight: 800,
                  boxShadow: "0 16px 32px rgba(22, 58, 99, 0.22)",
                  "&:hover": {
                    bgcolor: "#112f4f",
                    boxShadow: "0 18px 36px rgba(22, 58, 99, 0.26)",
                  },
                }}
              >
                ورود
              </Button>
            </Box>
          </Toolbar>
        </AppBar>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            gap: { xs: 2, md: 2.5 },
            p: { xs: 1.5, sm: 2, md: 2.5 },
          }}
        >
          <Box
            component="aside"
            sx={{
              width: { xs: "100%", lg: LEFT_DRAWER_WIDTH },
              flexShrink: 0,
              order: { xs: 3, lg: 1 },
            }}
          >
            <Paper
              elevation={0}
              sx={{
                borderRadius: { xs: 4, md: 5 },
                overflow: "hidden",
                bgcolor: alpha("#ffffff", 0.95),
                boxShadow: "0 20px 45px rgba(15, 23, 42, 0.09)",
              }}
            >
              <Box
                sx={{
                  p: { xs: 2, md: 2.5 },
                  background:
                    "linear-gradient(135deg, #163a63 0%, #214f86 100%)",
                  color: "#fff",
                }}
              >
                <Typography sx={{ fontWeight: 800, mb: 0.5 }}>
                  منوی داخلی
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.82 }}>
                  دسترسی سریع به بخش های سامانه
                </Typography>
              </Box>

              <Stack spacing={1.2} sx={{ p: 1.5 }}>
                {sideMenu.map((item, index) => (
                  <Button
                    key={item}
                    fullWidth
                    variant={index === 0 ? "contained" : "text"}
                    sx={{
                      justifyContent: "flex-start",
                      borderRadius: 3,
                      py: { xs: 1.15, md: 1.3 },
                      px: 1.8,
                      fontWeight: 700,
                      color: index === 0 ? "#fff" : "#334155",
                      bgcolor: index === 0 ? "#163a63" : "#ffffff",
                      boxShadow:
                        index === 0
                          ? "0 12px 28px rgba(22, 58, 99, 0.20)"
                          : "0 10px 24px rgba(15, 23, 42, 0.05)",
                      "&:hover": {
                        bgcolor: index === 0 ? "#112f4f" : "#f8fbff",
                        boxShadow:
                          index === 0
                            ? "0 14px 30px rgba(22, 58, 99, 0.24)"
                            : "0 12px 28px rgba(15, 23, 42, 0.07)",
                      },
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </Stack>
            </Paper>
          </Box>

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              minWidth: 0,
              order: { xs: 1, lg: 2 },
            }}
          >
            <Stack spacing={2.5}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3.5 },
                  borderRadius: { xs: 4, md: 6 },
                  color: "#fff",
                  position: "relative",
                  overflow: "hidden",
                  background:
                    "linear-gradient(135deg, #163a63 0%, #2563a6 100%)",
                  boxShadow: "0 24px 50px rgba(22, 58, 99, 0.24)",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 15% 20%, ${alpha(
                      "#ffffff",
                      0.14
                    )}, transparent 24%)`,
                  }}
                />

                <Stack spacing={2} sx={{ position: "relative", zIndex: 1 }}>
                  <Chip
                    label="سامانه خدمات پیمانکاری فرعی"
                    sx={{
                      alignSelf: "flex-start",
                      maxWidth: "100%",
                      bgcolor: alpha("#ffffff", 0.16),
                      color: "#fff",
                      fontWeight: 700,
                      boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
                      "& .MuiChip-label": {
                        px: { xs: 1.25, sm: 1.5 },
                        whiteSpace: "normal",
                      },
                    }}
                  />

                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 900,
                      lineHeight: 1.5,
                      fontSize: { xs: "1.35rem", sm: "1.6rem", md: "2.1rem" },
                    }}
                  >
                    درگاه رسمی، یکپارچه و مدرن برای مدیریت تعاملات، عضویت و
                    خدمات الکترونیکی
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      lineHeight: 2,
                      color: alpha("#ffffff", 0.92),
                      maxWidth: 760,
                      fontSize: { xs: "0.92rem", sm: "1rem" },
                    }}
                  >
                    این سامانه برای ارائه خدمات رسمی، تسهیل ارتباط میان فعالان
                    حوزه پیمانکاری فرعی و ایجاد دسترسی سریع به اطلاعات، اطلاعیه
                    ها و فرآیندهای اجرایی طراحی شده است.
                  </Typography>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    flexWrap="wrap"
                  >
                    <Button
                      variant="contained"
                      sx={{
                        width: { xs: "100%", sm: "auto" },
                        bgcolor: "#fff",
                        color: "#163a63",
                        borderRadius: 999,
                        px: 3,
                        py: 1,
                        fontWeight: 800,
                        boxShadow: "0 14px 28px rgba(0,0,0,0.14)",
                        "&:hover": {
                          bgcolor: "#f8fafc",
                        },
                      }}
                    >
                      ورود به خدمات
                    </Button>
                    <Button
                      variant="outlined"
                      sx={{
                        width: { xs: "100%", sm: "auto" },
                        borderRadius: 999,
                        px: 3,
                        py: 1,
                        color: "#fff",
                        borderColor: "transparent",
                        bgcolor: alpha("#ffffff", 0.08),
                        boxShadow: "0 10px 24px rgba(0,0,0,0.10)",
                        "&:hover": {
                          borderColor: "transparent",
                          bgcolor: alpha("#ffffff", 0.12),
                        },
                      }}
                    >
                      مشاهده راهنما
                    </Button>
                  </Stack>
                </Stack>
              </Paper>

              <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                {stats.map((item) => (
                  <Paper
                    key={item.label}
                    elevation={0}
                    sx={{
                      flex: 1,
                      p: { xs: 2, md: 2.5 },
                      borderRadius: 4,
                      bgcolor: alpha("#ffffff", 0.96),
                      boxShadow: "0 16px 34px rgba(15, 23, 42, 0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: { xs: 26, md: 30 },
                        fontWeight: 900,
                        color: "#163a63",
                        mb: 0.5,
                      }}
                    >
                      {item.value}
                    </Typography>
                    <Typography color="text.secondary">{item.label}</Typography>
                  </Paper>
                ))}
              </Stack>

              <Paper
                elevation={0}
                sx={{
                  borderRadius: { xs: 4, md: 5 },
                  overflow: "hidden",
                  bgcolor: alpha("#ffffff", 0.96),
                  boxShadow: "0 20px 44px rgba(15, 23, 42, 0.08)",
                }}
              >
                <Box
                  sx={{
                    px: { xs: 2, md: 3 },
                    py: { xs: 1.8, md: 2.2 },
                    background:
                      "linear-gradient(180deg, #f8fbff 0%, #eef4fa 100%)",
                  }}
                >
                  <Typography sx={{ fontWeight: 800, color: "#16324f" }}>
                    محتوای اصلی
                  </Typography>
                </Box>

                <Box sx={{ p: { xs: 2, md: 3 } }}>
                  <Typography
                    variant="body1"
                    sx={{ color: "text.secondary", lineHeight: 2, mb: 2.5 }}
                  >
                    این بخش می تواند برای نمایش اخبار رسمی، گزارش ها، فهرست
                    خدمات، وضعیت درخواست ها و سایر محتوای کلیدی سامانه مورد
                    استفاده قرار گیرد.
                  </Typography>

                  <Box
                    sx={{
                      minHeight: { xs: 220, sm: 280, md: 340 },
                      borderRadius: 4,
                      p: { xs: 2, md: 3 },
                      bgcolor: "#f8fbfd",
                      boxShadow: "inset 0 2px 12px rgba(15, 23, 42, 0.04)",
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: "#16324f", mb: 1 }}
                    >
                      فضای نمایش محتوا
                    </Typography>
                    <Typography color="text.secondary" sx={{ lineHeight: 2 }}>
                      در این بخش می توانید جدول ها، اخبار، کارت های آماری، وضعیت
                      کاربران، فرم ها یا داشبوردهای اجرایی را قرار دهید.
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Stack>
          </Box>

          <Box
            component="aside"
            sx={{
              width: { xs: "100%", lg: RIGHT_DRAWER_WIDTH },
              flexShrink: 0,
              order: { xs: 2, lg: 3 },
            }}
          >
            <Stack spacing={2}>
              <Paper
                elevation={0}
                sx={{
                  borderRadius: { xs: 4, md: 5 },
                  overflow: "hidden",
                  bgcolor: alpha("#ffffff", 0.95),
                  boxShadow: "0 20px 45px rgba(15, 23, 42, 0.09)",
                }}
              >
                <Box
                  sx={{
                    p: { xs: 2, md: 2.5 },
                    background:
                      "linear-gradient(180deg, #f8fbff 0%, #eef4fa 100%)",
                  }}
                >
                  <Typography sx={{ fontWeight: 800, color: "#16324f" }}>
                    دسترسی سریع
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", mt: 0.5 }}
                  >
                    لینک های مهم و کاربردی
                  </Typography>
                </Box>

                <Stack
                  spacing={1.2}
                  sx={{
                    p: 1.5,
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, minmax(0, 1fr))",
                      lg: "1fr",
                    },
                  }}
                >
                  {quickLinks.map((item) => (
                    <Paper
                      key={item}
                      elevation={0}
                      sx={{
                        p: { xs: 1.5, md: 1.8 },
                        borderRadius: 3,
                        bgcolor: "#ffffff",
                        boxShadow: "0 12px 26px rgba(15, 23, 42, 0.07)",
                        transition: "0.2s ease",
                        cursor: "pointer",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: "0 18px 32px rgba(15, 23, 42, 0.10)",
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: "#334155",
                          textAlign: "center",
                        }}
                      >
                        {item}
                      </Typography>
                    </Paper>
                  ))}
                </Stack>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, md: 2.5 },
                  borderRadius: { xs: 4, md: 5 },
                  bgcolor: alpha("#ffffff", 0.95),
                  boxShadow: "0 20px 44px rgba(15, 23, 42, 0.08)",
                }}
              >
                <Typography sx={{ fontWeight: 800, color: "#16324f", mb: 1 }}>
                  اطلاعیه
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ lineHeight: 2, color: "text.secondary" }}
                >
                  آخرین اخبار، تغییرات فرآیندها و زمان بندی های رسمی می تواند در
                  این بخش نمایش داده شود.
                </Typography>
              </Paper>
            </Stack>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default App;
