-- Të dhëna shembull (fiktive për testim)
INSERT INTO mjeket (emri_mbiemri, specializimi, telefoni) VALUES
('Arben Krasniqi', 'Mjekësi familjare', '044 123 456'),
('Elira Berisha', 'Pediatri', '049 234 567'),
('Driton Hoxha', 'Stomatologji', '045 345 678');

INSERT INTO pacientet (emri_mbiemri, data_lindjes, telefoni) VALUES
('Besa Gashi', '1995-04-12', '049 123 456'),
('Luan Shala', '1988-09-25', '044 987 654'),
('Erza Morina', '2001-01-30', '045 555 222');

INSERT INTO terminet (pacient_id, mjek_id, data_terminit, ora_terminit, arsyeja, statusi) VALUES
(1, 1, '2026-12-22', '09:00:00', 'Kontroll i përgjithshëm', 'Konfirmuar'),
(2, 2, '2026-12-22', '10:30:00', 'Konsultë pediatrike', 'Në pritje'),
(3, 3, '2026-12-23', '14:00:00', 'Kontroll dentar', 'Konfirmuar');
