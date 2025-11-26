import { Card, CardHeader, CardTitle, CardContent } from "../lightswind/card";
import ProfessionalProfile from "./SkillCategory";
import { motion } from "framer-motion";

export const EducationSection = () => {
  return (
    <motion.section
      id="education"
      className="space-y-10 py-10 px-6"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Education */}
      <div>
        <motion.h3
          className="text-3xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Education
        </motion.h3>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-1 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <CardTitle>EC-Council Certification</CardTitle>
              <p className="text-sm text-muted-foreground">
                EC-Council — 2021 – 2024
              </p>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2">
              <p>
                Advanced cybersecurity and ethical hacking training over 3 years,
                focusing on security best practices and penetration testing.
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Completed comprehensive security certification program</li>
                <li>Specialized in network security and vulnerability assessment</li>
                <li>Hands-on experience with security tools and frameworks</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Master's Degree in Web Development</CardTitle>
              <p className="text-sm text-muted-foreground">
                FSBM - Faculté des Sciences Ben M'sick — 2016 – 2020
              </p>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2">
              <p>
                Comprehensive program in <strong>Web Development</strong>,
                <strong> App Programming</strong>, and
                <strong> UI/UX Design</strong>.
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Mastered modern web technologies and frameworks</li>
                <li>Developed full-stack applications and mobile apps</li>
                <li>Specialized in user-centered design principles</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <ProfessionalProfile />
    </motion.section>
  );
};
