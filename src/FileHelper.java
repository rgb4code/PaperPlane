import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;


public class FileHelper {

    private FileHelper() {
    }

    public static boolean saveLines(String folderPath, String fileName, List<String> lines) {
        File folder = new File(folderPath);
        if (!folder.exists()) {
            folder.mkdirs();
        }

        File file = new File(folder, fileName);

        try {
            PrintWriter writer = new PrintWriter(file);

            for (String line : lines) {
                if (line == null) {
                    writer.println("");
                } else {
                    writer.println(line);
                }
            }

            writer.close();
            return true;
        } catch (FileNotFoundException e) {
            System.out.println("Could not save " + fileName + ": " + e.getMessage());
            return false;
        }
    }

    public static List<String> loadLines(String folderPath, String fileName) {
        List<String> lines = new ArrayList<>();
        File file = new File(folderPath, fileName);

        if (!file.exists()) {
            return lines;
        }

        try {
            Scanner reader = new Scanner(file);

            while (reader.hasNextLine()) {
                String line = reader.nextLine();
                if (!line.isEmpty()) {
                    lines.add(line);
                }
            }

            reader.close();
        } catch (FileNotFoundException e) {
            System.out.println("Could not load " + fileName + ": " + e.getMessage());
        }

        return lines;
    }

    public static String joinFields(String[] fields) {
        if (fields == null || fields.length == 0) {
            return "";
        }

        String result = "";

        for (int i = 0; i < fields.length; i++) {
            if (i > 0) {
                result = result + "|";
            }

            if (fields[i] == null) {
                result = result + "";
            } else {
                result = result + fields[i].trim();
            }
        }

        return result;
    }

    public static String[] splitFields(String line) {
        if (line == null) {
            return new String[0];
        }

        return line.split("\\|", -1);
    }
}
