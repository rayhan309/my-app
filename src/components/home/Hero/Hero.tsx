"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TypingRotator from "@/components/home/Hero/TypingRotator";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const socialLinks = [
  { href: "https://github.com/rayhan309", label: "GitHub", Icon: FaGithub },
  {
    href: "https://www.linkedin.com/in/abu-rayhan-dev-2514b5390/",
    label: "LinkedIn",
    Icon: FaLinkedin,
  },
  { href: "https://x.com/AbuRayhan1818", label: "X", Icon: FaTwitter },
  { href: "https://facebook.com/aburayhan1818/", label: "Facebook", Icon: FaFacebook },
];

export default function Hero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        pt: { xs: 4, md: 8 },
        pb: { xs: 10, md: 16 },
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1.15fr 0.85fr" },
          gap: { xs: 7, lg: 10 },
          alignItems: "center",
        }}
      >
          <motion.div initial="hidden" animate="visible">
            <Stack spacing={3.5}>
              <motion.div variants={fadeUp} custom={0}>
                <Typography
                  variant="overline"
                  sx={{
                    letterSpacing: "0.22em",
                    color: "text.secondary",
                    fontWeight: 500,
                  }}
                >
                  Senior Full-stack Engineer · Dhaka
                </Typography>
              </motion.div>

              <motion.div variants={fadeUp} custom={0.08}>
                <Typography
                  variant="h1"
                  className="font-display"
                  sx={{
                    fontSize: { xs: "3rem", sm: "4rem", md: "4.75rem", lg: "5.4rem" },
                    maxWidth: 720,
                  }}
                >
                  Building <TypingRotator /> products for ambitious teams.
                </Typography>
              </motion.div>

              <motion.div variants={fadeUp} custom={0.18}>
                <Typography
                  color="text.secondary"
                  sx={{ maxWidth: 520, fontSize: { xs: "1.05rem", md: "1.15rem" }, lineHeight: 1.8 }}
                >
                  I&apos;m Abu Rayhan. I design and build high-performance web
                  applications end to end—backend services, payments, and polished
                  interfaces—where product taste and engineering rigor meet.
                </Typography>
              </motion.div>

              <motion.div variants={fadeUp} custom={0.28}>
                <Stack
                  direction="row"
                  useFlexGap
                  sx={{
                    gap: { xs: 1, sm: 1.5 },
                    flexWrap: "nowrap",
                    "& .MuiButton-root": {
                      whiteSpace: "nowrap",
                      flex: { xs: "1 1 auto", sm: "0 0 auto" },
                      px: { xs: 1.25, sm: 2.75 },
                      fontSize: { xs: "0.8rem", sm: "0.95rem" },
                      minWidth: 0,
                    },
                    "& .MuiButton-endIcon, & .MuiButton-startIcon": {
                      ml: { xs: 0.5, sm: 1 },
                    },
                    "& .MuiButton-startIcon": { mr: { xs: 0.5, sm: 1 }, ml: 0 },
                  }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    href="https://wa.me/8801621807642?text=Hi! I'm interested in working with you."
                    target="_blank"
                    component="a"
                    endIcon={<ArrowUpRight size={16} />}
                  >
                    <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                      Start a project
                    </Box>
                    <Box component="span" sx={{ display: { xs: "inline", sm: "none" } }}>
                      Hire me
                    </Box>
                  </Button>
                  <Button variant="outlined" size="large" href="/projects" component="a">
                    <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                      Selected work
                    </Box>
                    <Box component="span" sx={{ display: { xs: "inline", sm: "none" } }}>
                      My work
                    </Box>
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    href="/Abu_Rayhan_CV.pdf"
                    download="Abu_Rayhan_CV.pdf"
                    component="a"
                    startIcon={<Download size={16} />}
                  >
                    <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                      Download CV
                    </Box>
                    <Box component="span" sx={{ display: { xs: "inline", sm: "none" } }}>
                      CV
                    </Box>
                  </Button>
                </Stack>
              </motion.div>

              <motion.div variants={fadeUp} custom={0.38}>
                <Stack
                  direction="row"
                  useFlexGap
                  sx={{ pt: 1, color: "text.secondary", flexWrap: "wrap", columnGap: 2.5, rowGap: 1 }}
                >
                  {socialLinks.map((social) => (
                    <Typography
                      key={social.label}
                      component="a"
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="body2"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.75,
                        textDecoration: "none",
                        "&:hover": { color: "primary.main" },
                      }}
                    >
                      <social.Icon size={14} />
                      {social.label}
                    </Typography>
                  ))}
                </Stack>
              </motion.div>
            </Stack>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <Box sx={{ position: "relative", maxWidth: 480, mx: "auto" }}>
              <Box
                sx={{
                  position: "relative",
                  aspectRatio: "4 / 5",
                  overflow: "hidden",
                  borderRadius: "4px 4px 80px 4px",
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <Image
                  src="/hero-rayhan.png"
                  alt="Abu Rayhan at workstation"
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover object-[30%_18%]"
                  priority
                />
              </Box>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  mt: 2,
                  color: "text.secondary",
                }}
              >
                <Typography variant="caption" sx={{ letterSpacing: "0.12em", textTransform: "uppercase" }}>
                  Available worldwide
                </Typography>
                <Typography variant="caption" sx={{ letterSpacing: "0.12em", textTransform: "uppercase" }}>
                  111+ shipped
                </Typography>
              </Stack>
            </Box>
          </motion.div>
        </Box>
    </Box>
  );
}
