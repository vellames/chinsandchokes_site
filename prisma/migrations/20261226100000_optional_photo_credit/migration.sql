-- A picture no longer needs an author, a license and a source: each one is stored when it is known.
ALTER TABLE "Fighter" DROP CONSTRAINT "Fighter_photo_has_credit";
