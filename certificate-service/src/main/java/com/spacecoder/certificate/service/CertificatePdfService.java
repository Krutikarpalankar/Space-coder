package com.spacecoder.certificate.service;

import com.spacecoder.certificate.entity.Certificate;
import com.spacecoder.certificate.repository.CertificateRepository;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class CertificatePdfService {

    private final CertificateRepository certificateRepository;

    public CertificatePdfService(
            CertificateRepository certificateRepository) {

        this.certificateRepository = certificateRepository;
    }

    public byte[] generateCertificatePdf(
            String certificateNumber) {

        Certificate certificate =
                certificateRepository
                        .findByCertificateNumber(certificateNumber)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Certificate not found with number: "
                                                + certificateNumber));

        try {

            ByteArrayOutputStream outputStream =
                    new ByteArrayOutputStream();

            Document document =
                    new Document(PageSize.A4);

            PdfWriter.getInstance(
                    document,
                    outputStream
            );

            document.open();

            // Title
            Font titleFont =
                    new Font(
                            Font.HELVETICA,
                            28,
                            Font.BOLD
                    );

            Paragraph title =
                    new Paragraph(
                            "CERTIFICATE OF ACHIEVEMENT",
                            titleFont
                    );

            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);

            document.add(
                    new Paragraph("\n")
            );

            // Certificate Number
            Font normalFont =
                    new Font(
                            Font.HELVETICA,
                            12
                    );

            Paragraph certificateNo =
                    new Paragraph(
                            "Certificate No: "
                                    + certificate.getCertificateNumber(),
                            normalFont
                    );

            certificateNo.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(certificateNo);

            document.add(
                    new Paragraph("\n\n")
            );

            // Main message
            Font messageFont =
                    new Font(
                            Font.HELVETICA,
                            16
                    );

            Paragraph message =
                    new Paragraph(
                            "This certificate is proudly presented to",
                            messageFont
                    );

            message.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(message);

            document.add(
                    new Paragraph("\n")
            );

            // User
            Font userFont =
                    new Font(
                            Font.HELVETICA,
                            24,
                            Font.BOLD
                    );

            Paragraph user =
                    new Paragraph(
                            "User ID: "
                                    + certificate.getUserId(),
                            userFont
                    );

            user.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(user);

            document.add(
                    new Paragraph("\n")
            );

            // Achievement
            Font achievementFont =
                    new Font(
                            Font.HELVETICA,
                            18,
                            Font.BOLD
                    );

            Paragraph achievement =
                    new Paragraph(
                            certificate.getAchievement(),
                            achievementFont
                    );

            achievement.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(achievement);

            document.add(
                    new Paragraph("\n\n")
            );

            // Hackathon
            Paragraph hackathon =
                    new Paragraph(
                            "For participation in",
                            normalFont
                    );

            hackathon.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(hackathon);

            document.add(
                    new Paragraph("\n")
            );

            Font hackathonFont =
                    new Font(
                            Font.HELVETICA,
                            18,
                            Font.BOLD
                    );

            Paragraph hackathonTitle =
                    new Paragraph(
                            certificate.getHackathonTitle(),
                            hackathonFont
                    );

            hackathonTitle.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(hackathonTitle);

            document.add(
                    new Paragraph("\n")
            );

            // Team
            if (certificate.getTeamName() != null) {

                Paragraph team =
                        new Paragraph(
                                "Team: "
                                        + certificate.getTeamName(),
                                normalFont
                        );

                team.setAlignment(
                        Element.ALIGN_CENTER
                );

                document.add(team);
            }

            document.add(
                    new Paragraph("\n\n")
            );

            // Issue date
            Paragraph issuedAt =
                    new Paragraph(
                            "Issued At: "
                                    + certificate.getIssuedAt(),
                            normalFont
                    );

            issuedAt.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(issuedAt);

            document.add(
                    new Paragraph("\n\n\n")
            );

            // Signature
            Paragraph signature =
                    new Paragraph(
                            "________________________\n"
                                    + "SpaceCoder Authority",
                            normalFont
                    );

            signature.setAlignment(
                    Element.ALIGN_CENTER
            );

            document.add(signature);

            document.close();

            return outputStream.toByteArray();

        } catch (Exception e) {

            throw new RuntimeException(
                    "Error while generating certificate PDF",
                    e
            );
        }
    }
}